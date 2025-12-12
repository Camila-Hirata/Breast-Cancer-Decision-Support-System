import { Component, OnInit } from '@angular/core';
import { Alerta } from '../Alerta';
import { Inquerito } from '../Inquerito';
import { Utilizador } from '../Utilizador';
import { Utente } from '../Utente';
import { AuthService } from '../services/auth.service';
import { AlertaService } from '../services/alerta.service';
import { Router } from '@angular/router';

interface InqueritoAlerta {
  utilizador: Utilizador;
  utente: Utente;
  inquerito: Inquerito;
  alerta: Alerta;
}

@Component({
  selector: 'app-alerta',
  templateUrl: './alerta.component.html',
  styleUrls: ['./alerta.component.css']  // Corrigido: styleUrls
})
export class AlertaComponent implements OnInit {

  inqueritoAlerta: InqueritoAlerta[] = [];
  loading = true;
  error: string | null = null;

  selectedInqueritoAlerta?: InqueritoAlerta;
  idMedico: string = '';
  nameUtente: string = '';
  dataInquerito: Date = new Date();
  probabilidade: number = 0;
  textoAlerta: string = '';
  dataAlerta: Date = new Date();
  idUtente: string = '';
  idInquerito: string = '';

  constructor(private authService: AuthService, private alertaService: AlertaService, private router: Router) { }

  ngOnInit(): void {
    if (!this.authService.currentMedico || !this.authService.currentMedico._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    this.idMedico = this.authService.currentMedico._id; 
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.authService.listUtenteByMedicoId2(this.idMedico).subscribe(
      (utentes) => {
        this.loadInqueritosAlertas(utentes);
      },
      (error) => {
        this.error = error.message || 'Erro ao carregar utentes';
        this.loading = false;
      }
    );
  }

  loadInqueritosAlertas(utentes: Utente[]): void {
    utentes.forEach(utente => {
      this.authService.listInqueritoByUtenteId(utente._id).subscribe(
        (inqueritos) => {
          if (inqueritos && inqueritos.length > 0) {
            this.authService.listAlertasByMedicoId(this.idMedico).subscribe(
              (alertas) => {
                console.log("Alertas" + alertas);
                if (alertas && alertas.length > 0) {
                  this.combineData(utentes, inqueritos, alertas);
                } else {
                  console.warn('Não há alertas disponíveis.');
                }
              },
              (error) => {
                console.warn('Erro ao carregar alertas', error);
              }
            );
          } else {
            console.log(`Utente ${utente._id} não tem inquéritos.`);
          }
        },
        (error) => {
          if (error.status !== 404) {
            console.warn(`Erro ao carregar inquéritos para utente ${utente._id}`, error);
          } else {
            console.log(`Erro 404: Inquéritos não encontrados para o utente ${utente._id}.`);
          }
        }
      );
    });
    this.loading = false;  // Atualiza o estado de carregamento após tentar carregar todos os utentes
  }
  

  combineData(utentes: Utente[], inqueritos: Inquerito[], alertas: Alerta[]): void {
    if (!utentes || utentes.length === 0 || !inqueritos || inqueritos.length === 0 || !alertas || alertas.length === 0) {
      console.warn('Utentes, inquéritos ou alertas não definidos ou vazios.');
      return;
    }
  
    this.inqueritoAlerta = [];
  
    alertas.forEach((alerta) => {
      const inquerito = inqueritos.find(i => i._id === alerta.inquerito);
      if (inquerito) {
        const utente = utentes.find(u => u._id === inquerito.utente);
        if (utente) {
          this.authService.getUtilizadorById(utente.utilizador).subscribe(
            (utilizador) => {
              console.log("inque" + inquerito);
              this.inqueritoAlerta.push({
                utilizador: utilizador,
                utente: utente,
                inquerito: inquerito,
                alerta: alerta
              });
            },
            (error) => {
              console.warn(`Erro ao carregar utilizador ${utente.utilizador}`, error);
            }
          );
        }
      }
    });
  }
  
  

  selectAlerta(inqueritoAlerta: InqueritoAlerta) {
    this.selectedInqueritoAlerta = inqueritoAlerta;
    this.nameUtente = inqueritoAlerta.utilizador.name;
    this.dataInquerito = inqueritoAlerta.inquerito.data;
    this.probabilidade = inqueritoAlerta.inquerito.probabilidade_Final;
    this.textoAlerta = inqueritoAlerta.alerta.textoAlerta;
    this.dataAlerta = inqueritoAlerta.alerta.data;
    this.idUtente = inqueritoAlerta.utente._id;
    this.idInquerito = inqueritoAlerta.inquerito._id;
  }

  redirectToRegistarRecomendacao(): void {
    this.router.navigate(['recomendacao'], {
      queryParams: {
        idMedico: this.authService.currentMedico._id,
        idInquerito: this.idInquerito,
        idUtente: this.idUtente,
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/medico']);
  }
  

}
