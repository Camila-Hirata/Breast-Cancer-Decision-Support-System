import { Component, OnInit } from '@angular/core';
import { Utente } from '../Utente';
import { Utilizador } from '../Utilizador';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})

export class AdminComponent implements OnInit {

  
  constructor(private authService:AuthService,  private router: Router) {}
ngOnInit():void{
  
}

}
