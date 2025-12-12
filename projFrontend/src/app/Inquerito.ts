export interface Inquerito {
    utente: string;
    data: Date;
    probabilidade_Final: number;
    respostasInquerito: RespostasInquerito;
    _id: string;
  }
  
  export interface RespostasInquerito {
    InfoPessoal: {
      dataNascimento: Date;
      sexo: string | null;
    };
    InfoMedicas: {
      resposicaoHormonal: string | null;
      exposicaoRadiacao: string | null;
      conhecimentoGeneBRAC1: string | null;
      geneBRAC1: string | null;
    };
    EstiloVida: {
      freqAlcool: string | null;
      dieta: string | null;
    };
    HistoricoFamiliar: {
      parente1CancroMama: string | null;
    };
    MedidasPrimarias: {
      peso: number | null;
      altura: number | null;
    };
    PerguntasFem: {
      idadeMenstruacao: number | null;
      menopausa: string | null;
      idadeMenopausa: number | null;
      gravidez: string | null;
      idade1Filho: number | null;
      historialCancroMamaFem: string | null;
    };
    PerguntasMasc: {
      historialCancroMamaMasc: string | null;
    };
  }
  