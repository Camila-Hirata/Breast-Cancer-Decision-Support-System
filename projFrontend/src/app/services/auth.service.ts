import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable, of, throwError } from 'rxjs';
import { Utilizador } from '../Utilizador'
import { catchError, map, switchMap } from 'rxjs/operators';
import { Utente } from '../Utente';
import { Medico } from '../Medico';
import { Inquerito } from '../Inquerito';
import { Recomendacao } from '../Recomendacao';
import { Alerta } from '../Alerta';
import { Router } from '@angular/router';
import { response } from 'express';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/med';

  currentUtilizador: Utilizador = {
    _id: '',
    name: '',
    palavraPasse: '',
    email: '',
    isAdmin: false
  };

  currentUtente: Utente = {
    _id: '',
    medico: '',
    utilizador: '',
    estado: 0
  };

  currentMedico: Medico = {
    _id: '',
    utilizador: '',
    especialidade: '',
    estado: 0
  };

  utilizadorId: string = '';
  utilizadorToken: any = null;
  utilizadorTipo: any = null;
  medicoID: any = null;
  utenteID: any = null;

  medicos: Medico[] = [];
  utentes: Utente[] = [];

  constructor(private http: HttpClient, private router: Router) { }

  login(email: string, palavraPasse: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = JSON.stringify({ email, palavraPasse });

    return this.http.post(`${this.baseUrl}/login`, body, { headers }).pipe(
      switchMap((response: any) => {
        if (response && response.token) {
          this.utilizadorId = response.utilizadorId;
          this.utilizadorTipo = response.utilizadorTipo;
          this.utilizadorToken = response.token;

          return this.getCurrentUtilizador().pipe(
            switchMap((utilizador: Utilizador) => {
              this.currentUtilizador = utilizador;

              if (response.utilizadorTipo === 'medico') {
                return this.fetchMedicoByIdUtilizador(response.utilizadorId).pipe(
                  switchMap((medico: Medico) => {
                    this.currentMedico = medico;
                    this.medicoID = this.currentMedico._id;
                    if (this.currentMedico.estado === 0) {
                      // Se o estado do currentUtente for 0, não permite o login
                      return throwError(() => new Error('Médico não está ativo'));
                    }
                    return of(response);
                  })
                );
              } else if (response.utilizadorTipo === 'utente') {
                return this.fetchUtenteByIdUtilizador(response.utilizadorId).pipe(
                  switchMap((utente: Utente) => {
                    this.currentUtente = utente;
                    this.utenteID = this.currentUtente._id;
                    if (this.currentUtente.estado === 0) {
                      // Se o estado do currentUtente for 0, não permite o login
                      return throwError(() => new Error('Utente não está ativo'));
                    }
                    return of(response);
                  })
                );
              } else {
                return of(response);
              }
            })
          );
        }
        return of(null); // Retorna null se não houver uma resposta adequada
      })
    );
  }




  //Faz um POST para registar um novo utilizador 
  createUtilizador(utilizador: Utilizador): Observable<any> {
    return this.http.post<any>(this.baseUrl + '/Register/Utilizador', utilizador);
  }

  
  //Post de inquerito
  createInquerito(idUtente: String, newInquerito: Inquerito): Observable<Inquerito> {
    return this.http.post<Inquerito>(this.baseUrl+'/Utentes/'+idUtente+'/Inqueritos', newInquerito)
  }



  getUtilizadores(): Observable<any> {
    return this.http.get<any>(this.baseUrl + '/ListUtilizadores').pipe(
      catchError(error => {
        console.error('Erro ao buscar utilizadores', error);
        return throwError(error);
      })
    );
  }

  //ir buscar o objeto
  fetchMedico(medicoId: string | null): Observable<Medico | null> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    const url = `${this.baseUrl}/medicos/${medicoId}`;

    return this.http.get<{ medico: Medico | null }>(url, { headers }).pipe(
      map(response => response?.medico || null), // Extraia o medico do objeto retornado
      catchError(error => {
        console.error('Error fetching medico:', error);
        return of(null); // Retorna um Observable com valor null em caso de erro
      })
    );
  }

  getMedicoByIdUtilizador(idMedico: string): Observable<Medico> {
    const url = `${this.baseUrl}/medicos/utilizador_name/${idMedico}`;
    return this.http.get<{medico: Medico}>(url).pipe(
      map(response => response.medico));
  }

  // Obter o ID do médico através do seu ID de utilizador
  private fetchMedicoId(utilizadorId: string): Observable<string> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    return this.http.get<{ medicoId: string }>(`${this.baseUrl}/medicos/utilizador/${utilizadorId}`, { headers }).pipe(
      map(response => response.medicoId)
    );
  }




  // Obter o Utente do paciente através do seu ID de utilizador --- ATUALIZADO
  private fetchUtenteByIdUtilizador(utilizadorId: string): Observable<Utente> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    return this.http.get<{ utente: Utente }>(`${this.baseUrl}/utentes/utilizadores/${utilizadorId}`, { headers }).pipe(
      map(response => response.utente)
    );
  }
  

  // Obter o médico através do seu ID de utilizador
  private fetchMedicoByIdUtilizador(utilizadorId: string): Observable<Medico> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    return this.http.get<{ medico: Medico }>(`${this.baseUrl}/medicos/utilizador/${utilizadorId}`, { headers }).pipe(
      map(response => response.medico)
    );
  }


  listUtenteByMedicoId(): Observable<Utente[]> {
    return this.http.get<{ utentes: Utente[] }>(`${this.baseUrl}/ListUtentes/${this.medicoID}`).pipe(
      map(response => response.utentes)
    );
  }

  listUtenteByMedicoId2(idMedico: string): Observable<Utente[]> {
    return this.http.get<{ utentes: Utente[] }>(`${this.baseUrl}/ListUtentes/${idMedico}`).pipe(
      map(response => response.utentes)
    );
  }


  // Invocado após o login para obter os dados do utilizador 
  getCurrentUtilizador(): Observable<Utilizador> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    return this.http.get<{ utilizador: Utilizador }>(`${this.baseUrl}/Utilizadores/${this.utilizadorId}`, { headers }).pipe(
      map(response => response.utilizador)
    );
  }


  // Obtém um utilizador pelo ID
  getUtilizadorNameById(utilizadorId: string): Observable<string> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');

    return this.http.get<{ utilizador: Utilizador }>(`${this.baseUrl}/Utilizadores/${utilizadorId}`, { headers }).pipe(
      map(response => response.utilizador.name),
      catchError(error => {
        console.error('Erro ao buscar utilizador por ID:', error);
        return throwError(error);
      })
    );
  }


  // Obtém um utilizador pelo ID-
  getUtilizadorById(utilizadorId: string): Observable<Utilizador> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');

    return this.http.get<{ utilizador: Utilizador }>(`${this.baseUrl}/Utilizadores/${utilizadorId}`, { headers }).pipe(
      map(response => response.utilizador),
      catchError(error => {
        console.error('Erro ao buscar utilizador por ID:', error);
        return throwError(error);
      })
    );
  }





  // Retorna o token do utilizador atual
  getCurrentUtilizadorToken(): string | null {
    return this.utilizadorToken;
  }

  // Carrega os dados do paciente atual através de um GET
  getCurrentUtente(): Observable<Utente> {
    return this.http.get<{ utente: Utente }>(`${this.baseUrl}/utentes/${this.currentUtente._id}`).pipe(
      map(response => response.utente)
    );
  }

  // Faz um GET para Listar os médicos todos
  getMedicos(): Observable<Medico[]> {
    return this.http.get<Medico[]>(this.baseUrl + '/ListMedicos').pipe(
      catchError(error => {
        console.error('Erro ao buscar médicos', error);
        return throwError(error);
      })
    );
  }

  // Faz um GET para listar todos os utentes -tiramos o token para a pag.domedixo
  getUtentes(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/ListUtentes`).pipe(
      catchError(error => {
        console.error('Erro ao buscar utentes', error);
        return throwError(error);
      })
    );
  }

  updateUtenteStatus(idUtente: string, idMedico: string, idUtilizador: string, estado: number): Observable<any> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    console.log('Token:', this.utilizadorToken);
    console.log('Headers:', headers);
    return this.http.put(`${this.baseUrl}/Utente/${idUtente}`, { medico: idMedico, utilizador: idUtilizador, estado: estado }, { headers }).pipe(
      catchError(error => {
        console.error('Erro ao mudar utentes', error);
        return throwError(error);
      })
    );
  }

  updateMedicoStatus(idMedico: string, idUtilizador: string, especialidade:string, estado: number): Observable<any> {
    const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    console.log('Token:', this.utilizadorToken);
    console.log('Headers:', headers);
    return this.http.put(`${this.baseUrl}/Medico/${idMedico}`, { utilizador: idUtilizador, especialidade:especialidade, estado: estado }, { headers }).pipe(
      catchError(error => {  //aqui e medico
        console.error('Erro ao mudar médicos', error);
        return throwError(error);
      })
    );
  }


  updateUtilizador(utilizadorId: string, name: string, email: string, isAdmin: boolean, palavraPasse: string): Observable<any> {
    const url = `${this.baseUrl}/Utilizador/${utilizadorId}`;
  
    return this.http.put(url, {name, email, isAdmin, palavraPasse}).pipe(
      catchError(error => {
        console.error('Erro ao atualizar utilizador:', error);
        return throwError(error);
      })
    );
  }


  //Lista os inqueritos de um dado utente
  listInqueritoByUtenteId(idUtente: string): Observable<Inquerito[]> {
    //const headers = new HttpHeaders().set('x-access-token', this.utilizadorToken || '');
    //console.log("token: "+ this.utilizadorToken);
    return this.http.get<{ inqueritos: Inquerito[] }>(`${this.baseUrl}/Utentes/${idUtente}/Inqueritos`).pipe(
      map(response => response.inqueritos)
      
    );
  }



  listRecomendacoesByUtenteId(idUtente: string): Observable<Recomendacao[]> {
    return this.http.get<{ recomendacoes: Recomendacao[] }>(`${this.baseUrl}/Utente/${idUtente}/Recomendacoes`).pipe(
      map(response => response.recomendacoes)
    );
  }

  listAlertasByMedicoId(idMedico: string): Observable<any> {
  return this.http.get<{ alertas: Alerta[] }>(`${this.baseUrl}/ListaAlertas/${idMedico}`).pipe(
    map(response => {
      console.log(response); // Adicionando console.log para depurar
      return response;
    })
  );
}

getMedicoByUtenteId(idUtente: string): Observable<Medico> {
  return this.http.get<{ medicos: Medico }>(`${this.baseUrl}/medicos/utentes/${idUtente}`).pipe(
    map(response => response.medicos)
  );
}


















  // "Limpa" os dados todos após logout e redireciona o utilizador para a página inicial
  logout(): void {
    this.utilizadorToken = null;
    this.utilizadorId = '';
    this.utilizadorToken = null;
    this.utilizadorTipo = null;
    this.medicoID = null;
    this.utenteID = null;

    this.currentUtilizador = {
      _id: '',
      name: '',
      palavraPasse: '',
      email: '',
      isAdmin: false
    };

    this.currentUtente = {
      _id: '',
      medico: '',
      utilizador: '',
      estado: 0
    };

    this.currentMedico = {
      _id: '',
      utilizador: '',
      especialidade: '',
      estado: 0
    };

    this.router.navigate(['']);
  }

}
