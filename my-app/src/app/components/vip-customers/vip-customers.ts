import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-vip-customers',
  standalone: false,
  templateUrl: './vip-customers.html',
  styleUrl: './vip-customers.css',
})
export class VipCustomers {
  topN: number = 3;
  vipList: any[] = [];
  errMessage = '';

  constructor(private http: HttpClient, public authService: Auth) {}

  loadVIP() {
    if (!this.authService.isEmployee()) {
      this.errMessage = 'Only employees can view this!';
      return;
    }
    this.http.get('/vip-customers/' + this.topN).subscribe({
      next: (data: any) => { this.vipList = data; this.errMessage = ''; },
      error: () => { this.errMessage = 'Failed to load VIP customers'; }
    });
  }
}
