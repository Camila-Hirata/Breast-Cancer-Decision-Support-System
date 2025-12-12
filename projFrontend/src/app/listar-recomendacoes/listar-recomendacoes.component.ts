import { Component } from '@angular/core';
import { Utente } from '../Utente';
import { Recomendacao } from '../Recomendacao';
import { Inquerito } from '../Inquerito';
import { AuthService } from '../services/auth.service';
import { RecomendacaoService } from '../services/recomendacao.service';
import { Router } from '@angular/router';

interface InqueritoRecomedacao {
  inquerito: Inquerito;
  recomendacao: Recomendacao;
}

@Component({
  selector: 'app-listar-recomendacoes',
  templateUrl: './listar-recomendacoes.component.html',
  styleUrl: './listar-recomendacoes.component.css'
})
export class ListarRecomendacoesComponent {

  inqueritoRecomendacao: InqueritoRecomedacao[] = [];
  loading = true;
  error: string | null = null;

  recomendacoes: Recomendacao[] = [];
  inqueritos: Inquerito[] = [];


  selectedInqueritoRecomedacao?: InqueritoRecomedacao;
  idUtente: string = '';
  dataInquerito: Date = new Date();
  sugestaoRecomendacao: string = '';
  dataRecomendacao: Date = new Date();

  constructor(private authService: AuthService, private recomendacaoService: RecomendacaoService, private router: Router) { }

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
    this.idUtente = this.authService.currentUtente._id;
    console.log(this.idUtente);
    this.authService.listInqueritoByUtenteId(this.idUtente).subscribe(
      (inqueritos) => {
        if (inqueritos && inqueritos.length > 0) {
          this.inqueritos = inqueritos; // Armazenamos os inquéritos para uso posterior
          this.authService.listRecomendacoesByUtenteId(this.idUtente).subscribe(
            (recomendacoes) => {
              if (recomendacoes && recomendacoes.length > 0) {
                this.recomendacoes = recomendacoes; // Armazenamos as recomendações para uso posterior
                this.combineData(inqueritos, recomendacoes);
                this.loading = false;
              } else {
                console.warn("Não há recomendações");
              }
            },
            (error) => {
              console.warn("Erro ao carregar recomendações", error);
              this.loading = false; // Atualiza o estado de carregamento em caso de erro
            }
          );
        }
      },
      (error) => {
        if (error.status !== 404) {
          console.warn(`Erro ao carregar inquéritos para utente`, error);
        } else {
          console.log(`Erro 404: Inquéritos não encontrados para o utente`);
        }
        this.loading = false; // Atualiza o estado de carregamento em caso de erro
      }
    );
  }




  combineData(inqueritos: Inquerito[], recomendacoes: Recomendacao[]): void {
    recomendacoes.forEach((recomendacao) => {
      const inquerito = inqueritos.find(i => i._id === recomendacao.inquerito);
      if (inquerito) {
        this.inqueritoRecomendacao.push({
          inquerito: inquerito,
          recomendacao: recomendacao
        });
      }
    });
  }

  selectRecomendacao(inqueritoRecomendacao: InqueritoRecomedacao) {
    this.selectedInqueritoRecomedacao = inqueritoRecomendacao;
    this.dataInquerito = inqueritoRecomendacao.inquerito.data;
    this.sugestaoRecomendacao = inqueritoRecomendacao.recomendacao.sugestao;
    this.dataRecomendacao = inqueritoRecomendacao.recomendacao.data;

  }

  goBack(): void {
    this.router.navigate(['/utente']);
  }


}
