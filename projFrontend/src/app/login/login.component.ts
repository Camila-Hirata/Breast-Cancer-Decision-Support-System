import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service'; // Ajuste o caminho conforme necessário
import { Router } from '@angular/router';
import { Utente } from '../Utente';
import { Medico } from '../Medico';


// adicionar tambem o medico e utilizador, uma vez que ambos podem fazer login?

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email: string = '';
  palavraPasse: string = '';
  role: string = '';
  userEmail: string = '';

  
  constructor(private authService: AuthService, private router:Router) {}

    // Invoca a função login implementada em "auth.service". Consoante o tipo de utilizador selecionado no formulário de login (variável userType), o utilizador é redirecionado para a componente adequada
    login(): void {
      const credentials = { email: this.email, palavraPasse: this.palavraPasse };
    
      this.authService.login(credentials.email, credentials.palavraPasse).subscribe(
        response => {
          if (response && response.token) {
            alert('Login realizado com sucesso!');
            if (this.authService.utilizadorTipo === 'utente') {
              this.router.navigate(['utente']);
            } else if (this.authService.utilizadorTipo === 'medico') {
              this.router.navigate(['medico']);
            } else if (this.authService.utilizadorTipo === 'administrador') {
              this.router.navigate(['admin']);
            } else {
              this.router.navigate(['/']);
            }
          } else {
            alert(response.message);
          }
        },
        error => {
          if (error.message === 'Utente não está ativo') {
            alert('O seu estado não permite login.');
            location.reload(); // Recarrega a página
          } else if (error.message === 'Médico não está ativo') {
            alert('O seu estado não permite login.');
          } else {
            alert('Erro ao realizar login.');
            location.reload();
          }
        }
      );
    }
    

    redirectToRegister(): void {
      this.router.navigate(['register']);
    }

}
