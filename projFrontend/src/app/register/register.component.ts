import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service'; // Ajuste o caminho conforme necessário
import { Utilizador } from '../Utilizador';
import { Medico } from '../Medico';
import { Utente } from '../Utente';
import { UtenteService } from '../services/utente.service';
import { MedicoService } from '../services/medico.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Importe o FormsModule
import { SharedService } from '../services/shared.service';

// Interface para representar a combinação de dados de utilizadores e medicos
interface UtilizadorMedico {
  utilizador: Utilizador;
  medico: Medico;
}

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {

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


  newUtente: Utente = {
    _id: '',
    medico: '',
    utilizador: '',
    estado: 0
  }

  
  selectedUtilizador?: UtilizadorMedico;
  nameMedico: string = '';
  idUtilizadorMedico: string = '';

  utilizadorTipo: string = '';
  
  constructor(
    private authService: AuthService, 
    private utenteService: UtenteService, 
    private medicoService: MedicoService,
    private sharedService: SharedService, 
    private router: Router) {}

  ngOnInit(): void {
    this.loadData();
}

  onSubmit() {
    if (this.selectedUtilizador) {
      this.newUtente.medico = this.selectedUtilizador.medico._id;
    }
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
 


loadData(): void {
  this.loading = true;
  // Carrega utilizadores
  this.authService.getUtilizadores().subscribe(
    (utilizadores) => {
      this.sharedService.setUtilizadores(utilizadores);
      // Depois de carregar os utilizadores, carrega os médicos
      this.loadMedicos(utilizadores);
    },
    (error) => {
      this.error = error.message || 'Erro ao carregar utilizadores';
      this.loading = false;
    }
  );
}

loadMedicos(utilizadores: Utilizador[]): void {
  this.authService.getMedicos().subscribe(
    (medicos) => {
      this.sharedService.setMedicos(medicos);
      // Combina os dados de utilizadores e utentes
      this.combineUtilizadoresMedicos(utilizadores, medicos);
      this.loading = false;
    },
    (error) => {
      this.error = error.message || 'Erro ao carregar medicos';
      this.loading = false;
    }
  );
}

combineUtilizadoresMedicos(utilizadores: Utilizador[], medicos: Medico[]): void {
  // Limpa a lista para garantir que esteja vazia antes de preencher novamente
  this.utilizadorMedicos = [];
  // Para cada utilizador, encontra o utente correspondente e combina os dados
  utilizadores.forEach(utilizador => {
    const medico = medicos.find(u => u.utilizador === utilizador._id);
    if (medico && medico.estado === 1) {
      this.utilizadorMedicos.push({ utilizador: utilizador, medico: medico });
    }
  });
  
}

selectMedico( utilizadorMedico: UtilizadorMedico): void {
  this.selectedUtilizador = utilizadorMedico;
  this.nameMedico = utilizadorMedico.utilizador.name;
  //this.newUtente.medico = utilizadorMedico.medico._id;
  this.idUtilizadorMedico = utilizadorMedico.medico.utilizador;
}



// -----------------------------------

registerUtilizador() {
  this.authService.createUtilizador(this.newUtilizador).subscribe(
    (response: any) => {
      const utilizadorId = response.utilizador._id;
      this.newUtente.utilizador = utilizadorId;
      //console.log("idMedico register:" + this.newUtente.medico);
      this.createUtente();
    },
    error => {
      alert('Erro ao registar utilizador.');
    }
  );
}


  createUtente() {
    this.utenteService.createUtente(this.newUtente).subscribe(
      (response: any) => {
        const utenteId = response?.utente?._id; // Supondo que o backend retorna o ID do utente no objeto de resposta
        if (utenteId) {
          alert('Utente registado com sucesso!');
          alert('Aguarde ativação do mesmo por parte do admin');
          this.goBack();
        }
          else{
            alert('Erro ao registar paciente: ID do utente não encontrado.');
          }
      },
      error => {
        alert('Erro ao registar paciente');
      }
    );
  }

  
  goBack(): void {
    this.router.navigate(['/login']);
  }


}
