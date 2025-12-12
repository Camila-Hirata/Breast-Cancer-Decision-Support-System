import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

import { MedicoComponent } from './medico/medico.component';
import { ListarUtentesMedicoComponent } from './listar-utentes-medico/listar-utentes-medico.component';
import { ListarInqueritosComponent } from './listar-inqueritos/listar-inqueritos.component';
import { ListarRecomendacoesComponent } from './listar-recomendacoes/listar-recomendacoes.component';
import { AdminComponent } from './admin/admin.component';
import { UtenteComponent } from './utente/utente.component';
import { InqueritoComponent } from './inquerito/inquerito.component';
import { AlertaComponent } from './alerta/alerta.component';
import { RecomendacaoComponent } from './recomendacao/recomendacao.component';
import { AtivarUtentesComponent } from './ativar-utentes/ativar-utentes.component';
import { AtivarMedicosComponent } from './ativar-medicos/ativar-medicos.component';
import { RegistarMedicosComponent } from './registar-medicos/registar-medicos.component';
import { PaginaInicialComponent } from './pagina-inicial/pagina-inicial.component';
import { AlterarMedicoComponent } from './alterar-medico/alterar-medico.component';
import { AlterarUtenteComponent } from './alterar-utente/alterar-utente.component';
import { AppComponent } from './app.component';

const routes: Routes = [
  
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'medico', component: MedicoComponent },
  { path: 'utente', component: UtenteComponent },
  { path: 'inquerito', component: InqueritoComponent },
  { path: 'alerta', component: AlertaComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'recomendacao', component: RecomendacaoComponent, pathMatch:'full' }, 
  { path: 'listarUtentes_Medico', component: ListarUtentesMedicoComponent},
  { path: 'Listar_Inqueritos', component: ListarInqueritosComponent},
  { path: 'Listar_Recomendacoes', component: ListarRecomendacoesComponent},
  { path: 'Ativar_Utentes', component: AtivarUtentesComponent},
  { path: 'Ativar_Medicos', component: AtivarMedicosComponent},
  { path: 'Registar_Medicos', component: RegistarMedicosComponent},
  { path: 'Alterar_Utente/:idUtente', component: AlterarUtenteComponent},
  { path: 'Alterar_Medico/:idMedico', component: AlterarMedicoComponent},
  { path: 'Alterar_Utente', component: AlterarUtenteComponent},
  { path: 'Alterar_Medico', component: AlterarMedicoComponent},
  { path: 'inquerito/:idUtente', component: InqueritoComponent },
  {path:'', component: PaginaInicialComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
