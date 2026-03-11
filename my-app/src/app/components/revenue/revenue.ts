import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-revenue',
  standalone: false,
  templateUrl: './revenue.html',
  styleUrl: './revenue.css',
})
export class Revenue {
  year: number = new Date().getFullYear();
  revenueData: any = null;
  errMessage = '';
  isLoading = false;

  constructor(private http: HttpClient, public authService: Auth) {}

  getRevenue() {
    if (!this.authService.isEmployee()) {
      this.errMessage = 'Only employees can view revenue!';
      return;
    }
    if (!this.year || this.year < 2000) {
      this.errMessage = 'Please enter a valid year!';
      return;
    }
    this.isLoading = true;
    this.errMessage = '';
    this.revenueData = null;

    this.http.get('/revenue/' + this.year).subscribe({
      next: (data: any) => {
        this.revenueData = data;
        this.isLoading = false;
      },
      error: () => {
        this.errMessage = 'Failed to load revenue data!';
        this.isLoading = false;
      }
    });
  }
}
