import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Alerta } from '../Alerta';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlertaService {

  private baseUrl = 'http://localhost:8080/med';

  constructor(private http: HttpClient) { }

  createAlerta(newAlerta: any): Observable<Alerta> {
    return this.http.post<Alerta>( this.baseUrl + '/Register/Alerta' , newAlerta);
   }

   /*createAlerta(newAlerta: Partial<Alerta>): Observable<Alerta> {
    return this.http.post<Alerta>(`${this.baseUrl}/Register/Alerta`, newAlerta);
  }*/
   
  getAlertaByIdMedico(idMedico:string): Observable<Alerta> {
    return this.http.get<Alerta>(this.baseUrl + '/ListaAlertas/'+idMedico)
  }

}
