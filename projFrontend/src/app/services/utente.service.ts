import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
// import { FormAnswers, Utente } from '../Utente'; -- NÃO SEI SE É PRECISO IMPORTAR O INQUERITO ?
import { Utente } from '../Utente';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UtenteService {

  private baseUrl = 'http://localhost:8080/med';

  constructor(private http: HttpClient) { }

  // Método para fazer POST de um novo paciente
  createUtente(newUtente: Utente): Observable<Utente> {
    return this.http.post<Utente>( this.baseUrl + '/Register/Utente' , newUtente);
   }

  // Método para fazer GET e carregar a lista de pacientes
   listUtentes(medicoId: string): Observable<Utente[]> {
    const url = `${this.baseUrl}/ListUtentes/${medicoId}`;
    return this.http.get<Utente[]>(url);
  }

// Obter o paciente através do seu ID de paciente
 getUtentebyID(UtenteId: string): Observable<any> {
  return this.http.get<Utente>(`${this.baseUrl}/utentes/${UtenteId}`);
}

// Obter o paciente através do seu ID de paciente --- retorna utente
getUtentebyID_AlertaMedico(utenteId: string | null): Observable<Utente> {
  return this.http.get<Utente>(`${this.baseUrl}/utentes/${utenteId}`);
}

//update utente
updateUtente(utente: Utente): Observable<any> {
  return this.http.put<any>(`${this.baseUrl}/utentes/${utente._id}`, utente);
}




}
