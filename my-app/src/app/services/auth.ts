import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/internal/operators/map';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private currentUser: any = null;

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    const opts = { headers: new HttpHeaders().set('Content-Type','application/json'), responseType: 'text' as 'text' };
    return this.http.post('/login', JSON.stringify({ Email: email, Password: password }), opts).pipe(
      map(res => {
        const data = JSON.parse(res);
        if (data.success) this.currentUser = data;
        return data;
      })
    );
  }

  logout() { this.currentUser = null; }
  isLoggedIn() { return this.currentUser !== null; }
  getUser() { return this.currentUser; }
  isEmployee() { return this.currentUser?.role === 'employee'; }
}
