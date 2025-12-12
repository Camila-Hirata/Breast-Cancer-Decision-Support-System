import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service'; 
import { Alerta } from '../Alerta';
import { RecomendacaoService } from '../services/recomendacao.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { Recomendacao } from '../Recomendacao';


@Component({
  selector: 'app-recomendacao',
  templateUrl: './recomendacao.component.html',
  styleUrl: './recomendacao.component.css'
})

export class RecomendacaoComponent implements OnInit{

  newRecomendacao: Recomendacao = {
    _id: '',
    medico:'',
    inquerito: '',
    utente: '',
    sugestao: '', 
    data: new Date()
    }

    
  idMedico: string = '';
  idInquerito: string = '';
  idUtente: string = '';
  //sugestao:string = '';
  //data: Date = new Date();

  

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private recomendacaoService: RecomendacaoService
  ) {}

  ngOnInit(): void {
    if (!this.authService.currentUtilizador || !this.authService.currentUtilizador._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    this.route.queryParams.subscribe(params => {
      this.idMedico = params['idMedico'] || '';
      this.idInquerito = params['idInquerito'] || '';
      this.idUtente = params['idUtente'] || ''; 

      // Atualize o objeto newRecomendacao com os valores 
      this.newRecomendacao.medico = this.idMedico;
      this.newRecomendacao.inquerito = this.idInquerito;
      this.newRecomendacao.utente = this.idUtente;
    });
  }


  onSubmit() { 
    if (this.newRecomendacao.sugestao.trim() === '') {
      alert('Erro: A recomendação é de preenchimento obrigatório.');
      return;
    }

    console.log('Dados da recomendação sendo enviados:', this.newRecomendacao);
    this.registerRecomendacao();
    this.router.navigate(['medico']); 
  }

  registerRecomendacao() {

    const recomendacao = {
      medico: this.newRecomendacao.medico,
      inquerito: this.newRecomendacao.inquerito,
      utente: this.newRecomendacao.utente,
      sugestao: this.newRecomendacao.sugestao,
      data: this.newRecomendacao.data
    };

    this.recomendacaoService.createRecomendacao(recomendacao).subscribe(
      (response: any) => {
        console.log('Recomendação registrada com sucesso:', response);
        alert('Recomendação registrada com sucesso!');
        this.router.navigate(['medico']);
      },
      (error) => {
        console.error('Erro ao registrar recomendação:', error);
        alert('Erro ao registrar recomendação: ' + error.message);
      }
    );
  }




  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  goBack(): void {
    this.router.navigate(['/alerta']);
  }



  

}
