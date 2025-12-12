"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const { Schema } = mongoose_1.default;
const InqueritoSchema = new Schema({
    utente: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'Utente', required: true },
    data: { type: Date, required: true },
    probabilidade_Final: { type: Number, required: true, default: 0 }, // Adicionando o campo probabilidade_Final
    respostasInquerito: {
        InfoPessoal: {
            dataNascimento: { type: Date, default: null },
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
            idadeMenstruacao: { type: Number, required: true },
            menopausa: { type: String, default: null, enum: ['sim', 'não'] },
            idadeMenopausa: { type: Number, required: true },
            gravidez: { type: String, default: null, enum: ['sim', 'não'] },
            idade1Filho: { type: Number, required: true },
            historialCancroMamaFem: { type: String, default: null, enum: ['sim', 'não'] },
        },
        PerguntasMasc: {
            historialCancroMamaMasc: { type: String, default: null, enum: ['sim', 'não'] },
        }
    }
}, { collection: 'Inquerito' });
InqueritoSchema.pre('save', function (next) {
    console.log('Middleware pre save está sendo chamado...');
    let probabilidade = 0;
    const respostas = this.respostasInquerito;
    const infoPessoal = respostas === null || respostas === void 0 ? void 0 : respostas.InfoPessoal;
    const infoMedicas = respostas === null || respostas === void 0 ? void 0 : respostas.InfoMedicas;
    const estiloVida = respostas === null || respostas === void 0 ? void 0 : respostas.EstiloVida;
    const historicoFamiliar = respostas === null || respostas === void 0 ? void 0 : respostas.HistoricoFamiliar;
    const medidasPrimarias = respostas === null || respostas === void 0 ? void 0 : respostas.MedidasPrimarias;
    const perguntasFem = respostas === null || respostas === void 0 ? void 0 : respostas.PerguntasFem;
    const perguntasMasc = respostas === null || respostas === void 0 ? void 0 : respostas.PerguntasMasc;
    // Data de nascimento
    if (infoPessoal === null || infoPessoal === void 0 ? void 0 : infoPessoal.dataNascimento) {
        const age = (new Date()).getFullYear() - infoPessoal.dataNascimento.getFullYear();
        if (age > 65) {
            probabilidade += 5.8;
        }
    }
    // Sexo feminino
    if ((infoPessoal === null || infoPessoal === void 0 ? void 0 : infoPessoal.sexo) === 'feminino') {
        if ((perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.idadeMenstruacao) !== undefined && perguntasFem.idadeMenstruacao !== null) {
            if (perguntasFem.idadeMenstruacao < 12) {
                probabilidade += 1.3;
            }
        }
        if ((perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.menopausa) === 'sim' && (perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.idadeMenopausa) !== null && perguntasFem.idadeMenopausa > 55) {
            probabilidade += 1.5;
        }
        if ((perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.gravidez) === 'não') {
            probabilidade += 1.9;
        }
        else if ((perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.gravidez) === 'sim' && (perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.idade1Filho) !== null && perguntasFem.idade1Filho > 30) {
            probabilidade += 1.9;
        }
        if ((perguntasFem === null || perguntasFem === void 0 ? void 0 : perguntasFem.historialCancroMamaFem) === 'sim') {
            probabilidade += 6.8;
        }
    }
    // Sexo masculino
    if ((infoPessoal === null || infoPessoal === void 0 ? void 0 : infoPessoal.sexo) === 'masculino' && (perguntasMasc === null || perguntasMasc === void 0 ? void 0 : perguntasMasc.historialCancroMamaMasc) === 'sim') {
        probabilidade += 3.4;
    }
    if ((estiloVida === null || estiloVida === void 0 ? void 0 : estiloVida.freqAlcool) !== undefined && (estiloVida === null || estiloVida === void 0 ? void 0 : estiloVida.freqAlcool) !== null && (estiloVida === null || estiloVida === void 0 ? void 0 : estiloVida.freqAlcool) >= 2) {
        probabilidade += 1.2;
    }
    // Dieta saudável
    if ((estiloVida === null || estiloVida === void 0 ? void 0 : estiloVida.dieta) === 'não') {
        probabilidade += 1.4;
    }
    // Terapia de reposição hormonal
    if ((infoMedicas === null || infoMedicas === void 0 ? void 0 : infoMedicas.resposicaoHormonal) === 'sim') {
        probabilidade += 1.3;
    }
    // Exposição à radiação
    if ((infoMedicas === null || infoMedicas === void 0 ? void 0 : infoMedicas.exposicaoRadiacao) === 'sim') {
        probabilidade += 1.6;
    }
    // Parente de primeiro grau com cancro da mama
    if ((historicoFamiliar === null || historicoFamiliar === void 0 ? void 0 : historicoFamiliar.parente1CancroMama) === 'sim') {
        probabilidade += 4.8;
    }
    // Gene BRAC1
    if ((infoMedicas === null || infoMedicas === void 0 ? void 0 : infoMedicas.conhecimentoGeneBRAC1) === 'sim' && infoMedicas.geneBRAC1 === 'sim') {
        const age = (new Date()).getFullYear() - ((infoPessoal === null || infoPessoal === void 0 ? void 0 : infoPessoal.dataNascimento) ? infoPessoal.dataNascimento.getFullYear() : 0);
        if (age < 40) {
            probabilidade += 200;
        }
        else if (age >= 60 && age <= 69) {
            probabilidade += 15;
        }
    }
    // Definir manualmente probabilidade_Final no documento antes de salvar
    this.set('probabilidade_Final', probabilidade);
    console.log('Middleware pre save concluído.');
    next();
});
const inqueritoModel = mongoose_1.default.model('Inquerito', InqueritoSchema);
module.exports = inqueritoModel;
