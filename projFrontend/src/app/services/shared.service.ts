import { Injectable } from '@angular/core';
import { Utilizador } from '../Utilizador';
import { Medico } from '../Medico';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private utilizadores: Utilizador[] = [];
  private medicos: Medico[] = [];

  setUtilizadores(utilizadores: Utilizador[]): void {
    this.utilizadores = utilizadores;
  }

  getUtilizadores(): Utilizador[] {
    return this.utilizadores;
  }

  setMedicos(medicos: Medico[]): void {
    this.medicos = medicos;
  }

  getMedicos(): Medico[] {
    return this.medicos;
  }
}
