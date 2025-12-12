import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-pagina-inicial',
  templateUrl: './pagina-inicial.component.html',
  styleUrl: './pagina-inicial.component.css'
})

export class PaginaInicialComponent  {


  constructor(private authService: AuthService, private router: Router) {}

  isHomePage(): boolean {
    return this.router.url === '/';
  }
}
