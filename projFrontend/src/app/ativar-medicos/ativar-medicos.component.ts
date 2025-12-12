import { Component } from '@angular/core';
import { Medico } from '../Medico';
import { Utilizador } from '../Utilizador';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

// Interface para representar a combinação de dados de utilizadores e medicos
interface UtilizadorMedico {
  utilizador: Utilizador;
  medico: Medico;
}


@Component({
  selector: 'app-ativar-medicos',
  templateUrl: './ativar-medicos.component.html',
  styleUrl: './ativar-medicos.component.css'
})
export class AtivarMedicosComponent {

  utilizadorMedicos: UtilizadorMedico[] = [];
  loading = true;
  error: string | null = null;

  selectedUtilizador?: UtilizadorMedico;
  nameMedico: string = '';
  emailMedico: string = '';
  estadoMedico: number | null = null;
  especialidadeMedico: string = '';
  idUtilizador: string = '';

  constructor(private authService: AuthService, private router :Router) { }

  ngOnInit(): void {
    this.loadData(); // Carrega dados de utilizadores e medicos
  }

  redirectToAlterarMedico(): void {
    if (this.selectedUtilizador) {
      const medicoId = this.selectedUtilizador.medico._id;
      this.router.navigate(['/Alterar_Medico', medicoId]);
    }
  }

  loadData(): void {
    this.loading = true;
    // Carrega utilizadores
    this.authService.getUtilizadores().subscribe(
      (utilizadores) => {
        // Depois de carregar os utilizadores, carrega os medicoss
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
        // Combina os dados de utilizadores e medicos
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
    // Para cada utilizador, encontra o medico correspondente e combina os dados
    utilizadores.forEach(utilizador => {
      const medico = medicos.find(u => u.utilizador === utilizador._id);
      if (medico) {
        this.utilizadorMedicos.push({ utilizador: utilizador, medico: medico });
      }
    });
  }

  selectMedico(utilizadorMedico: UtilizadorMedico): void {
    this.selectedUtilizador = utilizadorMedico;
    this.nameMedico = utilizadorMedico.utilizador.name;
    this.emailMedico = utilizadorMedico.utilizador.email;
    this.estadoMedico = utilizadorMedico.medico.estado;
    this.especialidadeMedico = utilizadorMedico.medico.especialidade;
    this.idUtilizador = utilizadorMedico.medico.utilizador;
  }

  updateMedicoStatus(idMedico: string, idUtilizador: string, especialidade : string, estado: number): void {
    if (!this.selectedUtilizador) {
      console.error('Nenhum medico selecionado');
      return;
    }
    
    if (confirm('Tem certeza de que deseja mudar o estado deste medico?')) {
      this.authService.updateMedicoStatus(idMedico, idUtilizador, especialidade, estado).subscribe(
        (response) => {
          alert("Medico atualizado com sucesso");
          console.log('Medico atualizado com sucesso:', response);
          // Recarregar a lista após a atualização
          this.loadData();
        },
        (error) => {
          alert('Erro ao atualizar o estado do medico: ' + error.message);
        }
      );
    }
  }

  goBack(): void {
    this.router.navigate(['/admin']);
  }









}
