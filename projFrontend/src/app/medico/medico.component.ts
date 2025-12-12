import { Component, OnInit } from '@angular/core';
import { Utente } from '../Utente';
import { AuthService } from '../services/auth.service';
import { UtenteService } from '../services/utente.service';
import { Observable, map } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
import { Medico } from '../Medico';
import { Router } from '@angular/router';


@Component({
  selector: 'app-medico',
  templateUrl: './medico.component.html',
  styleUrl: './medico.component.css'
})
export class MedicoComponent implements OnInit {

  utentes: Utente[] = [];
  selectedUtente: Utente | null = null;
  medicoName: string | null = '';
  loading = true;

  utente_name: string = '';
  utente_email: string = '';
  showAlertas: boolean = false;

  constructor(private authService:AuthService, private utenteService: UtenteService, private router: Router) {}

  ngOnInit(): void {
    if (!this.authService.currentUtilizador || !this.authService.currentUtilizador._id) {
      // Exibir alerta informando que a sessão expirou
      alert('Sua sessão expirou. Por favor, faça login novamente.');
      // Redirecionar para a página de login
      this.router.navigate(['/login']);
      return; // Saia do método para interromper a execução restante
    }
    if (this.authService.utilizadorTipo === 'medico') {
      this.medicoName = this.authService.currentUtilizador.name;
      this.loadUtentes();
    }
  }

  loadUtentes(): void {
    if (this.authService.medicoID) {
      this.authService.listUtenteByMedicoId().subscribe(
        (utentes: Utente[]) => {
          this.utentes = utentes;
          this.loading = false;
        },
        error => {
          this.loading = false;
          alert("Erro ao carregar os pacientes do médico");
        }
      );
    } else {
      alert("Medico ID não está definido.");
    }
  }


  logout(): void {
    this.authService.logout();
  }


  toggleAlertas(): void {
    this.showAlertas = !this.showAlertas;
  } 
  }

