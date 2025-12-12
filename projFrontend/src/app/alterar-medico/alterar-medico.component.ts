import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Medico } from '../Medico';
import { Utilizador } from '../Utilizador';
import { AuthService } from '../services/auth.service';
import { MedicoService } from '../services/medico.service';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-alterar-medico',
  templateUrl: './alterar-medico.component.html',
  styleUrls: ['./alterar-medico.component.css']
})
export class AlterarMedicoComponent implements OnInit {

  medico: Medico = {
    _id: '',
    utilizador: '',
    especialidade: '',
    estado: 0
  };

  utilizador: Utilizador = {
    _id: '',
    name: '',
    palavraPasse: '',
    email: '',
    isAdmin: false
  };

  medicoId: string = '';
  loading = true;
  error: string | null = null;

  constructor(
    private authService: AuthService,
    private medicoService: MedicoService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.medicoId = params['idMedico'];
      if (this.medicoId) {
        this.loadMedicoDetails(this.medicoId);
      }
    }, 
    (error) => {
      this.error = error.message || 'Erro ao carregar médicos';
      this.loading = false;
    });
  }
  

  loadMedicoDetails(medicoId: string): void {
    this.medicoService.getMedicobyID(medicoId).subscribe(
      (response: any) => {
        console.log('Resposta da solicitação:', response);
        this.medico = response.medico;
        console.log("Medico" + this.medico);
        this.utilizador = response.medico.utilizador;
        this.loading = false;
      },
      error => {
        this.error = 'Erro ao carregar os detalhes do médico: ' + error.message;
        console.error('Erro ao carregar os detalhes do médico:', error);
        this.loading = false;
      }
    );
  }

  onSubmit() {
    // Verifica se todos os campos estão preenchidos
    if (this.utilizador.name && this.utilizador.email && this.utilizador.palavraPasse && this.medico.especialidade) {
      // Se todos os campos estiverem preenchidos, então atualiza o utilizador e o médico
      this.updateUtilizador();
      this.updateMedico();
    } else {
      // Se algum campo estiver vazio, exibe uma mensagem de alerta
      alert('Por favor, preencha todos os campos.');
    }
  }
  

  updateUtilizador(): void {
    this.authService.updateUtilizador(
      this.utilizador._id,
      this.utilizador.name,
      this.utilizador.email,
      this.utilizador.isAdmin,
      this.utilizador.palavraPasse
    ).subscribe(
      (response) => {
        console.log('Utilizador atualizado com sucesso:', response);
      },
      (error) => {
        alert('Erro ao atualizar os dados do utilizador: ' + error.message);
      }
    );
  }

  updateMedico(): void {
    this.authService.updateMedicoStatus(
      this.medico._id,
      this.utilizador._id,
      this.medico.especialidade,
      this.medico.estado
    ).subscribe(
      (response) => {
        alert("Médico atualizado com sucesso");
        console.log('Médico atualizado com sucesso:', response);
        // Navegar para a página de administração após a atualização bem-sucedida
        this.router.navigate(['/admin']);
      },
      (error) => {
        alert('Erro ao atualizar os dados do médico: ' + error.message);
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/Ativar_Medicos']);
  }
}
