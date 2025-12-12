import { Component } from '@angular/core';
import { Utente } from '../Utente';
import { Inquerito, RespostasInquerito } from '../Inquerito';
import { AuthService } from '../services/auth.service';
import { InqueritoService } from '../services/inquerito.service';
import { Router } from '@angular/router';

interface UtenteInquerito {
  utente: Utente;
  inquerito: Inquerito;
}

@Component({
  selector: 'app-listar-inqueritos',
  templateUrl: './listar-inqueritos.component.html',
  styleUrl: './listar-inqueritos.component.css'
})
export class ListarInqueritosComponent {

  utenteInqueritos: UtenteInquerito[] = [];
  
  loading = true;
  error: string | null = null;
 
  inqueritos: Inquerito[] = [];
  selectedInquerito?: Inquerito;

  idInquerito: string = '';
  selectedUtente?:UtenteInquerito; 
  idUtente: string = '';
  data: Date = new Date();
  respostasInquerito: {
    InfoPessoal: {
      dataNascimento: Date,
      sexo: string | null
    },
    InfoMedicas: {
      resposicaoHormonal: string | null,
      exposicaoRadiacao: string | null,
      conhecimentoGeneBRAC1: string | null,
      geneBRAC1: string | null
    },
    EstiloVida: {
      freqAlcool: string | null,
      dieta: string | null
    },
    HistoricoFamiliar: {
      parente1CancroMama: string | null
    },
    MedidasPrimarias: {
      peso: number | null,
      altura: number | null
    },
    PerguntasFem: {
      idadeMenstruacao: number | null,
      menopausa: string | null,
      idadeMenopausa: number | null,
      gravidez: string | null,
      idade1Filho: number | null,
      historialCancroMamaFem: string | null
    },
    PerguntasMasc: {
      historialCancroMamaMasc: string | null
    }
  } = {
    InfoPessoal: {
      dataNascimento: new Date(),
      sexo: null
    },
    InfoMedicas: {
      resposicaoHormonal: null,
      exposicaoRadiacao: null,
      conhecimentoGeneBRAC1: null,
      geneBRAC1: null
    },
    EstiloVida: {
      freqAlcool: null,
      dieta: null
    },
    HistoricoFamiliar: {
      parente1CancroMama: null
    },
    MedidasPrimarias: {
      peso: null,
      altura: null
    },
    PerguntasFem: {
      idadeMenstruacao: null,
      menopausa: null,
      idadeMenopausa: null,
      gravidez: null,
      idade1Filho: null,
      historialCancroMamaFem: null
    },
    PerguntasMasc: {
      historialCancroMamaMasc: null
    }
  };


  constructor(private authService: AuthService, private inqueritoService :InqueritoService, private router :Router) {}

 ngOnInit(): void {
    if (!this.authService.currentUtente || !this.authService.currentUtente._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    this.idUtente = this.authService.currentUtente._id;
    this.loadData();
   
  }



    loadData(): void {
      this.loading = true;
      console.log("IdUTENTE: " + this.idUtente);
      this.authService.listInqueritoByUtenteId(this.idUtente).subscribe(
        (inqueritos) => {
          if (inqueritos && inqueritos.length > 0) {
            this.inqueritos = inqueritos; // Use assignment instead of push to avoid nested arrays
            console.log("Inqueritos:" + inqueritos);
          }
          this.loading = false; // Mover esta linha para dentro do bloco de sucesso da solicitação assíncrona
        },
        (error) => {
          if (error.status !== 404) {
            console.warn("Erro ao carregar inquéritos para utente");
          } else {
            console.log("Erro 404: Inquéritos não encontrados para o utente");
          }
          this.loading = false; // Mover esta linha para dentro do bloco de erro da solicitação assíncrona
        }
      );
    }
    
    

    combineUtentesInqueritos(utentes: Utente[], inqueritos: Inquerito[]): void {
      this.utenteInqueritos = [];
      // Para cada utente, encontra os inqueritos correspondente e combina os dados
      utentes.forEach(utente => {
        const inquerito = inqueritos.find(u => u.utente === utente._id);
        if (inquerito) {
          this.utenteInqueritos.push({ utente: utente, inquerito: inquerito });
        }
      });
    }

  selectInquerito(inquerito: Inquerito): void {
    this.selectedInquerito = inquerito;
    this.idUtente = inquerito.utente;
    this.data = inquerito.data;
    this.respostasInquerito = inquerito.respostasInquerito;
    this.idInquerito = inquerito._id;
  }


  loadInqueritoDetails(id: string): void {
    this.inqueritoService.getInqueritos(id).subscribe(
      (response) => {
        this.data = response.data;
        this.respostasInquerito = response.respostasInquerito;
      },
      error => {
        console.error('Erro ao carregar os detalhes do paciente:', error);
      }
    );
  }

goBack(): void {
  this.router.navigate(['/utente']);
}

}
