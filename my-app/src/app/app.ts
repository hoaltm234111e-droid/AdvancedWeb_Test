import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from './services/auth';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  constructor(public authService: Auth, private router: Router) {}
  logout() { this.authService.logout(); this.router.navigate(['login']); }
}
