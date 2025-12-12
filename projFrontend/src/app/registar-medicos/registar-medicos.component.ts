import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service'; // Ajuste o caminho conforme necessário
import { Utilizador } from '../Utilizador';
import { Medico } from '../Medico';
import { Utente } from '../Utente';
import { UtenteService } from '../services/utente.service';
import { MedicoService } from '../services/medico.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Importe o FormsModule

interface UtilizadorMedico{
  utilizador: Utilizador;
  medico: Medico;
}


@Component({
  selector: 'app-registar-medicos',
  templateUrl: './registar-medicos.component.html',
  styleUrl: './registar-medicos.component.css'
})


export class RegistarMedicosComponent {
  utilizadorMedicos: UtilizadorMedico[] = [];
  loading = true;
  error: string | null = null;


  newUtilizador: Utilizador = {
    _id: '',
    name: '',
    palavraPasse: '',
    email: '',
    isAdmin: false
  }


  newMedico: Medico = {
    _id: '',
    utilizador: '',
    especialidade: '',
    estado: 0
  }

  
  selectedUtilizador?: UtilizadorMedico;
  
  constructor(private authService: AuthService, private utenteService: UtenteService, private medicoService: MedicoService, private router: Router) {}

  
  onSubmit() {
    this.checkEmailExists();
  }

  checkEmailExists() {
    this.authService.getUtilizadores().subscribe(
      (utilizadores) => {
        const emailExists = utilizadores.some((utilizador: { email: string; }) => utilizador.email === this.newUtilizador.email);
        if (emailExists) {
          alert('Erro: E-mail já está associado a um utilizador.');
        } else {
          this.registerUtilizador();
        }
      },
      error => {
        this.error = error.message || 'Erro ao verificar e-mail';
      }
    );
  }

// -----------------------------------

registerUtilizador() {
  this.authService.createUtilizador(this.newUtilizador).subscribe(
    (response: any) => {
      const utilizadorId = response.utilizador._id;
      this.newMedico.utilizador = utilizadorId;
      //console.log("idMedico register:" + this.newUtente.medico);
      this.createMedico();
    },
    error => {
      alert('Erro ao registar utilizador.');
    }
  );
}


  // Invoca o método createMedico implementado na service "patient.service", que por sua vez envia a requisição HTTP para o backend
  createMedico() {
    this.medicoService.createMedico(this.newMedico).subscribe(
      response => {
        alert('Médico registado com sucesso!');
        this.goBack();
      },
      error => {
        alert('Erro ao registar médico');
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/admin']);
  }


}



