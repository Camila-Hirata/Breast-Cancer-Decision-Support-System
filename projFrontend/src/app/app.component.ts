import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from './services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'projFrontend';

  constructor(private authService: AuthService, private router: Router) {}


  /*isHomePage(): boolean {
    return this.router.url === '/';
  }*/
}
