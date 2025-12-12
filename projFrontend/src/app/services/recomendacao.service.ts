import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Recomendacao } from '../Recomendacao';
import { Observable, ObservedValuesFromArray } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecomendacaoService {
  private baseUrl = 'http://localhost:8080/med';

  constructor(private http: HttpClient) { }

  createRecomendacao(newRecomendacao: any): Observable<Recomendacao> {
    return this.http.post<Recomendacao>( this.baseUrl + '/Register/Recomendacao' , newRecomendacao);
   }




  updateRecomendacao(idRecomendacao: string, updatedRecomendacao: Recomendacao): Observable<any> {
    return this.http.put<Recomendacao>(`${this.baseUrl}/Recomendacoes/${idRecomendacao}`, updatedRecomendacao);
  }


  //uma recomendacao especifica de um utente
  getRecomendacaoEspecificaByIdUtenteAndIdInquerito(idUtente:string, idRecomendacao: string): Observable<any> {
    return this.http.get<any>(this.baseUrl+'/Utente/'+idUtente+'/Recomendacoes/'+idRecomendacao);
  }
}


