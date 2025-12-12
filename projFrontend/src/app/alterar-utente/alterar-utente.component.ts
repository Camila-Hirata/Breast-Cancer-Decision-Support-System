import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Utente } from '../Utente';
import { Medico } from '../Medico';
import { Utilizador } from '../Utilizador';
import { AuthService } from '../services/auth.service';
import { UtenteService } from '../services/utente.service';
import { SharedService } from '../services/shared.service';

interface UtilizadorMedico {
  utilizador: Utilizador;
  medico: Medico;
}

@Component({
  selector: 'app-alterar-utente',
  templateUrl: './alterar-utente.component.html',
  styleUrls: ['./alterar-utente.component.css']
})
export class AlterarUtenteComponent implements OnInit {

  utente: Utente = {
    _id: '',
    medico: '',
    utilizador: '',
    estado: 0
  };
  utilizador: Utilizador = {
    _id: '',
    name: '',
    palavraPasse: '',
    email: '',
    isAdmin: false
  };
  medico: Medico = {
    _id: '',
    utilizador: '',
    especialidade: '',
    estado: 0
  }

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
  nomeMedicoAssociado: string = '';
  nomeMedico: string = '';
  idMedico: string = '';
  idUtente: string = '';
  idUtilizador: string = '';
  estado = 0;

  utilizadorMedicos: UtilizadorMedico[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private authService: AuthService,
    private utenteService: UtenteService,
    private sharedService: SharedService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.authService.getUtilizadores().subscribe(
      (utilizadores) => {
        console.log(utilizadores);
        this.sharedService.setUtilizadores(utilizadores);
        this.loadMedicos(utilizadores); // Chamar a função para carregar os médicos após obter os utilizadores
        this.route.params.subscribe(params => {
          this.idUtente = params['idUtente'];
          if (this.idUtente) {
            this.loadUtenteDetails(this.idUtente);
          }
        });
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
        // Combina os dados de utilizadores e médicos
        this.utilizadorMedicos = this.combineUtilizadoresMedicos(
          utilizadores,
          medicos
        );
        console.log("utilizadorMedicos", this.utilizadorMedicos);

        this.route.params.subscribe(params => {
          const utenteId = params['idUtente'];
          console.log("utenteId", utenteId);
          if (utenteId) {
            this.loadUtenteDetails(utenteId);
          }
        });
      },
      (error) => {
        this.error = error.message || 'Erro ao carregar medicos';
        this.loading = false;
      }
    );
  }



  combineUtilizadoresMedicos(utilizadores: Utilizador[], medicos: Medico[]): UtilizadorMedico[] {
    const utilizadorMedicos: UtilizadorMedico[] = [];
    utilizadores.forEach(utilizador => {
      const medico = medicos.find(u => u.utilizador === utilizador._id);
      if (medico && medico.estado === 1) {
        utilizadorMedicos.push({ utilizador: utilizador, medico: medico });
      }
    });
    return utilizadorMedicos;
  }

  loadUtenteDetails(utenteId: string): void {
    this.utenteService.getUtentebyID(utenteId).subscribe(
      (response: any) => {
        console.log('Resposta da solicitação:', response);
        this.utente = response.utente;
        this.utilizador = response.utente.utilizador;
        this.medico = response.utente.medico;
        this.idUtilizador = this.utente.utilizador;
        this.estado = this.utente.estado;
        console.log("MEDICO_ID" + this.medico._id);
        // Define o nome do médico associado
        const medicoAssociado = this.utilizadorMedicos.find(um => um.medico._id === this.medico._id);
        if (medicoAssociado) {
          this.nomeMedico = medicoAssociado.utilizador.name;
          this.nomeMedicoAssociado = medicoAssociado.utilizador.name;
          console.log("Nome" + this.nomeMedico);
        }

        this.loading = false;
      },
      error => {
        this.error = 'Erro ao carregar os detalhes do utente: ' + error.message;
        console.error('Erro ao carregar os detalhes do utente:', error);
        this.loading = false;
      }
    )
  }

  selectMedico(utilizadorMedico: UtilizadorMedico): void {
    this.selectedUtilizador = utilizadorMedico;
    this.nomeMedico = utilizadorMedico.utilizador.name;
    this.idMedico = utilizadorMedico.medico._id;
    console.log("TESTE" + this.nomeMedico);
  }

  onSubmit() {
    if (this.selectedUtilizador) {
      this.newUtente.medico = this.selectedUtilizador.medico._id;
      this.newUtente.estado = this.estado;
      this.newUtente._id = this.utente._id;
      this.newUtente.utilizador = this.utilizador._id;
      this.newUtilizador._id = this.utilizador._id;
      this.newUtilizador.name = this.utilizador.name;
      this.newUtilizador.palavraPasse = this.utilizador.palavraPasse;
      this.newUtilizador.email = this.utilizador.email;
      this.newUtilizador.isAdmin = this.utilizador.isAdmin;
    }
    this.checkEmailExists();
  }

  checkEmailExists() {
    this.authService.getUtilizadores().subscribe(
      (utilizadores) => {
        const emailExists = utilizadores.some((utilizador: { email: string; _id: string }) => {
          // Verifica se o e-mail já está associado a outro utilizador
          if (utilizador.email === this.newUtilizador.email && utilizador._id !== this.newUtilizador._id) {
            return true;
          }
          return false;
        });
        if (emailExists) {
          alert('Erro: E-mail já está associado a outro utilizador.');
        } else {
          this.updateUtilizador();
          this.updateUtente(); // Chama o método para atualizar o utente
        }
      },
      error => {
        this.error = error.message || 'Erro ao verificar e-mail';
      }
    );
  }

  updateUtente(): void {
    if (!this.selectedUtilizador) {
      console.error('Nenhum utente selecionado');
      alert("Preencha todos os campos!");
      return;
    }
  
    if (confirm('Tem certeza de que deseja mudar o estado deste utente?')) {
      console.log('ID do Utente:', this.newUtente._id);
      console.log('ID do Médico:', this.newUtente.medico);
      console.log('ID do Utilizador:', this.newUtente.utilizador);
      console.log('Estado do Utente:', this.newUtente.estado);
  
      this.authService.updateUtenteStatus(
        this.newUtente._id,
        this.newUtente.medico,
        this.newUtente.utilizador,
        this.newUtente.estado
      ).subscribe(
        (response) => {
          alert("Utente atualizado com sucesso");
          console.log('Utente atualizado com sucesso:', response);
          
          // Navegar para a página de administração após a atualização bem-sucedida
          this.router.navigate(['/admin']);
        },
        (error) => {
          alert('Erro ao atualizar o estado do utente: ' + error.message);
        }
      );
    }
  }
  

  updateUtilizador(): void {
    if (!this.selectedUtilizador) {
      console.error('Nenhum utilizador selecionado');
      return;
    }
    this.authService.updateUtilizador(
      this.newUtilizador._id,
      this.newUtilizador.name,
      this.newUtilizador.email,
      this.newUtilizador.isAdmin,
      this.newUtilizador.palavraPasse
    ).subscribe(
      (response) => {
        console.log('Utilizador atualizado com sucesso:', response);
      },
      (error) => {
        alert('Erro ao atualizar o estado do utente: ' + error.message);
      }
    );
  }



  goBack(): void {
    this.router.navigate(['/Ativar_Utentes']);
  }
}
