import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UtenteService } from '../services/utente.service';
import { Medico } from '../Medico';
import { Utilizador } from '../Utilizador';
import { Router } from '@angular/router';
import { Utente } from '../Utente';

interface UtilizadorMedico {
  utilizador: Utilizador;
  medico: Medico;
}

@Component({
  selector: 'app-utente',
  templateUrl: './utente.component.html',
  styleUrls: ['./utente.component.css'] // Corrigido 'styleUrl' para 'styleUrls'
})
export class UtenteComponent implements OnInit {
  utilizadorMedico: UtilizadorMedico | undefined;

  loading = true;
  error: string | null = null;
  utenteName: string | null = '';
  utenteEmail: string | null = '';
  medicoName: string | null = '';

  constructor(
    private authService: AuthService,
    private utenteService: UtenteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.currentUtilizador || !this.authService.currentUtilizador._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    if (this.authService.utilizadorTipo === 'utente') {
      this.utenteName = this.authService.currentUtilizador.name;
      this.utenteEmail = this.authService.currentUtilizador.email;
      this.loadData();
    }
  }

  loadData(): void {
    this.loading = true;
    // Verifica se o currentUtente tem um medico associado
    if (this.authService.currentUtente.medico) {
      // Carrega o médico pelo ID do médico associado ao utente
      this.loadMedico();
    } else {
      this.error = 'Médico não associado ao utente';
      this.loading = false;
    }
  }

  loadMedico(): void {
    this.authService.getMedicoByIdUtilizador(this.authService.currentUtente.medico).subscribe(
      (medico: Medico) => {
        // Carrega o utilizador pelo ID do utilizador associado ao médico
        this.loadUtilizador(medico.utilizador, medico);
      },
      (error) => {
        this.error = error.message || 'Erro ao carregar médico';
        this.loading = false;
      }
    );
  }
  
  loadUtilizador(idUtilizador: string, medico: Medico): void {
    this.authService.getUtilizadorById(idUtilizador).subscribe(
      (utilizador: Utilizador) => {
        this.utilizadorMedico = { utilizador, medico };
        this.medicoName = utilizador.name;
        this.loading = false;
      },
      (error) => {
        this.error = error.message || 'Erro ao carregar utilizador';
        this.loading = false;
      }
    );
  }
}  
