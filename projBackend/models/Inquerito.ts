import mongoose from 'mongoose';
const { Schema } = mongoose;
import idUtente = require("./Utente"); 

const InqueritoSchema = new Schema({
    utente: { type: mongoose.Schema.Types.ObjectId, ref: 'Utente', required: true },
    data: { type: Date, required: true },
    probabilidade_Final: { type: Number, required: true, default: 0 }, // Adicionando o campo probabilidade_Final
    respostasInquerito: {
        InfoPessoal: {
            dataNascimento: { type: Date,default: null },
            sexo: { type: String, default: null, enum: ['masculino', 'feminino'] },
        },
        InfoMedicas: {
            resposicaoHormonal: { type: String, default: null, enum: ['sim', 'não'] },
            exposicaoRadiacao: { type: String, default: null, enum: ['sim', 'não'] },
            conhecimentoGeneBRAC1: { type: String, default: null, enum: ['sim', 'não'] },
            geneBRAC1: { type: String, default: null, enum: ['sim', 'não'] },
        },
        EstiloVida: {
            freqAlcool: { type: Number, default: null },
            dieta: { type: String, default: null, enum: ['sim', 'não'] },
        },
        HistoricoFamiliar: {
            parente1CancroMama: { type: String, default: null, enum: ['sim', 'não'] },
        },
        MedidasPrimarias: {
            peso: { type: Number, default: null },
            altura: { type: Number, default: null },
        },
        PerguntasFem: {
            idadeMenstruacao: { type: Number, default:null },
            menopausa: { type: String, default: null, enum: ['sim', 'não'] },
            idadeMenopausa: { type: Number, default:null},
            gravidez: { type: String, default: null, enum: ['sim', 'não'] },
            idade1Filho: { type: Number, default:null },
            historialCancroMamaFem: { type: String, default: null, enum: ['sim', 'não'] },
        },
        PerguntasMasc: {
            historialCancroMamaMasc: { type: String, default: null, enum: ['sim', 'não'] },
        }
    }
}, {collection: 'Inquerito'});

InqueritoSchema.pre('save', function(next) {
    console.log('Middleware pre save está sendo chamado...');
    let probabilidade = 0;
    const respostas = this.respostasInquerito;

    const infoPessoal = respostas?.InfoPessoal;
    const infoMedicas = respostas?.InfoMedicas;
    const estiloVida = respostas?.EstiloVida;
    const historicoFamiliar = respostas?.HistoricoFamiliar;
    const medidasPrimarias = respostas?.MedidasPrimarias;
    const perguntasFem = respostas?.PerguntasFem;
    const perguntasMasc = respostas?.PerguntasMasc;

    // Data de nascimento
    if (infoPessoal?.dataNascimento) {
        const age = (new Date()).getFullYear() - infoPessoal.dataNascimento.getFullYear();
        if (age > 65) {
            probabilidade += 5.8;
        }
    }

    // Sexo feminino
    if (infoPessoal?.sexo === 'feminino') {
        if (perguntasFem?.idadeMenstruacao !== undefined && perguntasFem.idadeMenstruacao !== null) {
            if (perguntasFem.idadeMenstruacao < 12) {
                probabilidade += 1.3;
            }
        }
        if (perguntasFem?.menopausa === 'sim' && perguntasFem?.idadeMenopausa !== null && perguntasFem.idadeMenopausa > 55) {
            probabilidade += 1.5;
        }
        if (perguntasFem?.gravidez === 'não') {
            probabilidade += 1.9;
        } else if (perguntasFem?.gravidez === 'sim' && perguntasFem?.idade1Filho !== null && perguntasFem.idade1Filho > 30) {
            probabilidade += 1.9;
        }
        if (perguntasFem?.historialCancroMamaFem === 'sim') {
            probabilidade += 6.8;
        }
    }

    // Sexo masculino
    if (infoPessoal?.sexo === 'masculino' && perguntasMasc?.historialCancroMamaMasc === 'sim') {
        probabilidade += 3.4;
    }

    if (estiloVida?.freqAlcool !== undefined && estiloVida?.freqAlcool !== null && estiloVida?.freqAlcool >= 2) {
        probabilidade += 1.2;
    }

    
    // Dieta saudável
    if (estiloVida?.dieta === 'não') {
        probabilidade += 1.4;
    }

    // Terapia de reposição hormonal
    if (infoMedicas?.resposicaoHormonal === 'sim') {
        probabilidade += 1.3;
    }

    // Exposição à radiação
    if (infoMedicas?.exposicaoRadiacao === 'sim') {
        probabilidade += 1.6;
    }

    // Parente de primeiro grau com cancro da mama
    if (historicoFamiliar?.parente1CancroMama === 'sim') {
        probabilidade += 4.8;
    }

    // Gene BRAC1
    if (infoMedicas?.conhecimentoGeneBRAC1 === 'sim' && infoMedicas.geneBRAC1 === 'sim') {
        const age = (new Date()).getFullYear() - (infoPessoal?.dataNascimento ? infoPessoal.dataNascimento.getFullYear() : 0);
        if (age < 40) {
            probabilidade += 200;
        } else if (age >= 60 && age <= 69) {
            probabilidade += 15;
        }
    }

    // Definir manualmente probabilidade_Final no documento antes de salvar
    this.set('probabilidade_Final', probabilidade);
    console.log('Middleware pre save concluído.');
    next();
});

const inqueritoModel = mongoose.model('Inquerito', InqueritoSchema);

module.exports = inqueritoModel;

// Interface para representar as respostas do formulário
export interface RespostasInquerito {
    InfoPessoal: {
        dataNascimento?: Date;
        sexo?: string;
        
    };
    InfoMedicas: {
        resposicaoHormonal?: string;
        exposicaoRadiacao?: string;
        conhecimentoGeneBRAC1?: string;
        geneBRAC1?: string;
    };
    EstiloVida: {
        freqAlcool?: number;
        dieta?: string;
    };
    HistoricoFamiliar: {
        parente1CancroMama?: string;
    };
    MedidasPrimarias: {
        peso?: number;
        altura?: number;
    };
    PerguntasFem: {
        idadeMenstruacao?: number;
        menopausa?: string;
        idadeMenopausa?: number;
        gravidez?: string;
        idade1Filho?: number;
        historialCancroMamaFem?: string;
    };
    PerguntasMasc: {
        historialCancroMamaMasc?: string;
    };
}

export default RespostasInquerito;
