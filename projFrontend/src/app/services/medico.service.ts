import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Medico } from '../Medico';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MedicoService {

  private baseUrl = 'http://localhost:8080/med';

  constructor(private http: HttpClient) { }

createMedico(newMedico: Medico): Observable<Medico> {
  return this.http.post<Medico>(this.baseUrl + '/Register/Medico', newMedico);
}

  
// Obter as informações dos utentes de um médico 
  getInfoUtentesDoMedico(idMedico: string): Observable<Medico[]> {
    return this.http.get<Medico[]>(this.baseUrl + '/ListUtentes/' + idMedico);
  }

 //obter o id do medico a partir do id do utilizador
  getIdMedicoFromUserId(utilizadorId: string): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/medicos/utilizador/' + utilizadorId);
  }


  //!!! NOVO
  // Obter o paciente através do seu ID de paciente
  getMedicobyID(medicoId: string): Observable<any> {
    return this.http.get<Medico>(`${this.baseUrl}/medicos/${medicoId}`);
  }

  



}
