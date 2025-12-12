import { Component } from '@angular/core';
import { Utente } from '../Utente';
import { Utilizador } from '../Utilizador';
import { Medico } from '../Medico';
import { AuthService } from '../services/auth.service';
import { UtenteService } from '../services/utente.service';
import { Router } from '@angular/router';


interface UtilizadorUtente {
  utilizador: Utilizador;
  utente: Utente;
}

@Component({
  selector: 'app-listar-utentes-medico',
  templateUrl: './listar-utentes-medico.component.html',
  styleUrl: './listar-utentes-medico.component.css'
})
export class ListarUtentesMedicoComponent {

  utilizadorUtentes: UtilizadorUtente[] = [];
  //utentes: Utente[] = [];
  //medicoName: string | null = '';
  loading = true;
  error: string | null = null;


  selectedUtilizador?: UtilizadorUtente;
  nameUtente: string = '';
  emailUtente: string = '';
  idUtilizador: string = '';
  //selectedUtente: Utente | null = null;
  


  // Inicializar o construtor com estes parâmetros sempre que quisermos "injetar" serviços na componente e/ou acrescentar navegabilidade (classe Router)
  constructor(private authService: AuthService, private utenteService :UtenteService,private router :Router) {}
  
  // Sempre que o admin aceder a componente "Admin", é invocado o método loadUsers para listar os utentes atuais
  ngOnInit(): void {
    if (!this.authService.currentUtilizador || !this.authService.currentUtilizador._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    this.loadData();
  }


// Invoca o método getUsers implementado em "auth.service", que por sua vez envia a requisição HTTP ao backend para listar os utilizadores atuais

    loadData(): void {
      this.loading = true;
      // Carrega utilizadores
      this.authService.getUtilizadores().subscribe(
        (utilizadores) => {
          // Depois de carregar os utilizadores, carrega os médicos
          this.loadUtentes(utilizadores);
        },
        (error) => {
          this.error = error.message || 'Erro ao carregar utilizadores';
          this.loading = false;
        }
      );
    }
    
    loadUtentes(utilizadores: Utilizador[]): void {
      this.authService.listUtenteByMedicoId().subscribe(
        (utentes) => {
          // Combina os dados de utilizadores e utentes
          this.combineUtilizadoresUtentes(utilizadores, utentes);
          this.loading = false;
        },
        (error) => {
          this.error = error.message || 'Erro ao carregar utentes';
          this.loading = false;
        }
      );
    }

    combineUtilizadoresUtentes(utilizadores: Utilizador[], utentes: Utente[]): void {
      // Limpa a lista para garantir que esteja vazia antes de preencher novamente
      this.utilizadorUtentes = [];
      // Para cada utilizador, encontra o utente correspondente e combina os dados
      utilizadores.forEach(utilizador => {
        const utente = utentes.find(u => u.utilizador === utilizador._id);
        if (utente) {
          this.utilizadorUtentes.push({ utilizador: utilizador, utente: utente });
        }
      });
    }

  selectUtente(utilizadorUtente: UtilizadorUtente): void {
    this.selectedUtilizador = utilizadorUtente;
    this.nameUtente = utilizadorUtente.utilizador.name;
    this.emailUtente = utilizadorUtente.utilizador.email;
    this.idUtilizador = utilizadorUtente.utente.utilizador;
  }



  // Invoca o método getPatientUser, implementado na "patient.service", que por sua vez envia uma requisição HTTP ao backend para obter os dados de um paciente consoante o seu ID de paciente
  loadUtenteDetails(id: string): void {
    this.utenteService.getUtentebyID(id).subscribe(
      (response) => {
        this.nameUtente = response.name;
        this.emailUtente = response.email;
      },
      error => {
        console.error('Erro ao carregar os detalhes do paciente:', error);
      }
    );
  }

goBack(): void {
  this.router.navigate(['/medico']);
}
  
}
