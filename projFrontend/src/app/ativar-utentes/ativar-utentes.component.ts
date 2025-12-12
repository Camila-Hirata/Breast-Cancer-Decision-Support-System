import { Component, OnInit } from '@angular/core';
import { Utente } from '../Utente';
import { Utilizador } from '../Utilizador';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';


// Interface para representar a combinação de dados de utilizadores e utentes
interface UtilizadorUtente {
  utilizador: Utilizador;
  utente: Utente;
}



@Component({
  selector: 'app-ativar-utentes',
  templateUrl: './ativar-utentes.component.html',
  styleUrl: './ativar-utentes.component.css'
})

export class AtivarUtentesComponent implements OnInit {
  utilizadorUtentes: UtilizadorUtente[] = [];
  loading = true;
  error: string | null = null;

  selectedUtilizador?: UtilizadorUtente;
  nameUtente: string = '';
  emailUtente: string = '';
  estadoUtente: number | null = null;
  idMedico: string = '';
  idUtilizador: string = '';

  constructor(private authService: AuthService, private router :Router) {}

  ngOnInit(): void {
      this.loadData(); // Carrega dados de utilizadores e utentes
  }

  redirectToAlterarUtente(): void {
    if (this.selectedUtilizador) {
      const utenteId = this.selectedUtilizador.utente._id;
      this.router.navigate(['/Alterar_Utente', utenteId]);
    }
  }

  loadData(): void {
    this.loading = true;
    // Carrega utilizadores
    this.authService.getUtilizadores().subscribe(
      (utilizadores) => {
        // Depois de carregar os utilizadores, carrega os utentes
        this.loadUtentes(utilizadores);
      },
      (error) => {
        this.error = error.message || 'Erro ao carregar utilizadores';
        this.loading = false;
      }
    );
  }

  loadUtentes(utilizadores: Utilizador[]): void {
    this.authService.getUtentes().subscribe(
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
    this.estadoUtente = utilizadorUtente.utente.estado;
    this.idMedico = utilizadorUtente.utente.medico;
    this.idUtilizador = utilizadorUtente.utente.utilizador;
  }

  updateUtenteStatus(idUtente: string, idMedico: string, idUtilizador: string, estado: number): void {
    if (!this.selectedUtilizador) {
      console.error('Nenhum utente selecionado');
      return;
    }
  
    if (confirm('Tem certeza de que deseja mudar o estado deste utente?')) {
      this.authService.updateUtenteStatus(idUtente, idMedico, idUtilizador,estado).subscribe(
        (response) => {
          alert("Utente atualizado com sucesso");
          console.log('Utente atualizado com sucesso:', response);
          // Recarregar a lista após a atualização
          this.loadData();
        },
        (error) => {
          alert('Erro ao atualizar o estado do utente: ' + error.message);
        }
      );
    }
  }

  goBack(): void {
    this.router.navigate(['/admin']);
  }
  
}
