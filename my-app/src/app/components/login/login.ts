import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email    = '';
  password = '';
  errMessage = '';

  constructor(private authService: Auth, private router: Router) {}

  login() {
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        if (res.success) this.router.navigate(['shopping']);
        else this.errMessage = '❌ Wrong email or password!';
      },
      error: () => { this.errMessage = 'Server error'; }
    });
  }
}
