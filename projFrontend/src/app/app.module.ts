import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MedicoComponent } from './medico/medico.component';
import { UtenteComponent } from './utente/utente.component';
import { InqueritoComponent } from './inquerito/inquerito.component';
import { AlertaComponent } from './alerta/alerta.component';
import { RecomendacaoComponent } from './recomendacao/recomendacao.component';
import { RegisterComponent } from './register/register.component';

import { LoginComponent } from './login/login.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AdminComponent } from './admin/admin.component';
import { ListarUtentesMedicoComponent } from './listar-utentes-medico/listar-utentes-medico.component';
import { ListarInqueritosComponent } from './listar-inqueritos/listar-inqueritos.component';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ListarRecomendacoesComponent } from './listar-recomendacoes/listar-recomendacoes.component';
import { AtivarUtentesComponent } from './ativar-utentes/ativar-utentes.component';
import { AtivarMedicosComponent } from './ativar-medicos/ativar-medicos.component';
import { RegistarMedicosComponent } from './registar-medicos/registar-medicos.component';
import { PaginaInicialComponent } from './pagina-inicial/pagina-inicial.component';
import { AlterarUtenteComponent } from './alterar-utente/alterar-utente.component';
import { AlterarMedicoComponent } from './alterar-medico/alterar-medico.component';
import { SharedService } from './services/shared.service'; 


@NgModule({
  declarations: [
    AppComponent,
    MedicoComponent,
    UtenteComponent,
    InqueritoComponent,
    AlertaComponent,
    RecomendacaoComponent,
    RegisterComponent,
    LoginComponent,
    NavbarComponent,
    AdminComponent,
    ListarUtentesMedicoComponent,
    ListarInqueritosComponent,
    ListarRecomendacoesComponent,
    AtivarUtentesComponent,
    AtivarMedicosComponent,
    RegistarMedicosComponent,
    PaginaInicialComponent,
    AlterarUtenteComponent,
    AlterarMedicoComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    FontAwesomeModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
