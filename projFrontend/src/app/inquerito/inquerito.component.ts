import { Component, OnInit } from '@angular/core';
import { Inquerito } from '../Inquerito';
import { Utente } from '../Utente';
import { Medico } from '../Medico';
import { Alerta } from '../Alerta';
import { AuthService } from '../services/auth.service';
import { InqueritoService } from '../services/inquerito.service';
import { AlertaService } from '../services/alerta.service';
import { UtenteService } from '../services/utente.service';
import { ActivatedRoute, Router, NavigationStart } from '@angular/router';


@Component({
  selector: 'app-inquerito',
  templateUrl: './inquerito.component.html',
  styleUrls: ['./inquerito.component.css']
})



export class InqueritoComponent implements OnInit {

  inquerito: Inquerito;
  error: string | null = null;


  loading: boolean = true;
  showPerguntasFem: boolean = true;
  showGeneBRAC1: boolean = false;
  showIdade1Filho: boolean = false; 
  showIdadeMenopausa: boolean = false;
  noShow: boolean = true;
  showPerguntaSeguinte: boolean = false;

  utenteId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private inqueritoService: InqueritoService,
    private alertaService: AlertaService,
    private utenteService: UtenteService,
    private router: Router
  ) {
    this.inquerito = this.initializeInquerito();
  }

  ngOnInit(): void {
    if (!this.authService.currentUtente || !this.authService.currentUtente._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    this.loading = false;
    this.utenteId = this.authService.currentUtente?._id ?? null;
    if (this.utenteId) {
      this.inquerito.utente = this.utenteId;
    }
  }

  initializeInquerito(): Inquerito {
    return {
      utente: '',
      data: new Date(),
      probabilidade_Final: 0,
      respostasInquerito: {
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
      },
      _id: ''
    };
  }

  onSexChange() {
    if (this.inquerito.respostasInquerito.InfoPessoal.sexo === 'feminino'){
      this.showPerguntasFem = true;
      this.noShow = false;
    } else if (this.inquerito.respostasInquerito.InfoPessoal.sexo === 'masculino'){
      this.showPerguntasFem = false;
      this.noShow = false;
    } else{
      this.noShow = true;
    }
  }

  onGravidezChange() {
    this.showIdade1Filho = this.inquerito.respostasInquerito.PerguntasFem.gravidez === 'sim';
    if (!this.showIdade1Filho) {
      this.inquerito.respostasInquerito.PerguntasFem.idade1Filho = null;
    }
  }

  onMenopausaChange() {
    this.showIdadeMenopausa = this.inquerito.respostasInquerito.PerguntasFem.menopausa === 'sim';
    if (!this.showIdadeMenopausa) {
      this.inquerito.respostasInquerito.PerguntasFem.idadeMenopausa = null;
    }
  }

  onConhecimentoGeneBracChange() {
    this.showGeneBRAC1 = this.inquerito.respostasInquerito.InfoMedicas.conhecimentoGeneBRAC1 === 'sim';
    if (!this.showGeneBRAC1) {
      this.inquerito.respostasInquerito.InfoMedicas.geneBRAC1 = null;
    }
  }

  saveInquerito(): void {
    this.inquerito.data = new Date();
    const payload = {
      data: this.inquerito.data.toISOString().split('T')[0], // Converte a data para o formato YYYY-MM-DD
      respostasInquerito: this.inquerito.respostasInquerito
    };

    const utenteId = this.utenteId ?? this.authService.currentUtente._id;

    this.inqueritoService.createInquerito(utenteId, payload).subscribe(
      (response: any) => {
        console.log(response);
        const inqueritoID = response?.inquerito?._id;
        if (inqueritoID) {
          alert('Inquérito registado com sucesso!');
          this.createAlerta(inqueritoID);
          this.goBack();
        }
      },
      error => {
        console.error('Erro ao gravar o inquérito:', error);
        alert('Erro ao gravar o inquérito: ' + error.message);
      }
    );
  }

  
  

  createAlerta(idInquerito: string): void {
    const medico = this.authService.currentUtente.medico;
    const alertaPayload = {
      medico: medico,
      inquerito: idInquerito
    };
    this.saveAlerta(alertaPayload);
  }

  
  saveAlerta(alertaPayload: any): void {
    this.alertaService.createAlerta(alertaPayload).subscribe(
      response => {
        console.log('Alerta criado com sucesso:', response);
        
      },
      error => {
        console.error('Erro ao criar o alerta:', error);
        //this.goBack();
      }
    );
  }
  


  goBack(): void {
    this.router.navigate(['/utente']);
  }

 

}


