import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Inquerito, RespostasInquerito } from '../Inquerito';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InqueritoService {

  private baseUrl = 'http://localhost:8080/med';

  constructor(private http: HttpClient) { }

//Post de inquerito
createInquerito(idUtente: string, payload: any): Observable<Inquerito> {
  const url = `${this.baseUrl}/Utentes/${idUtente}/Inqueritos`;
  return this.http.post<Inquerito>(url, payload);
}



// Método GET para obter um inquérito específico de um utente
getInqueritos(idUtente: string): Observable<any> {
  return this.http.get<any>(this.baseUrl+'/Utentes/'+idUtente+'/Inqueritos');
}




}





