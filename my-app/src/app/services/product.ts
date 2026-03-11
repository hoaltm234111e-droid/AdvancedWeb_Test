import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { throwError } from 'rxjs/internal/observable/throwError';
import { catchError } from 'rxjs/internal/operators/catchError';
import { retry } from 'rxjs/internal/operators/retry';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor(private http: HttpClient) {}

  getProducts(): Observable<any> {
    return this.http.get('/products').pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  postProduct(p: any): Observable<any> {
    return this.http.post('/products', p).pipe(
      catchError(this.handleError)
    );
  }

  putProduct(id: string, p: any): Observable<any> {
    return this.http.put('/products/' + id, p).pipe(
      catchError(this.handleError)
    );
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete('/products/' + id).pipe(
      catchError(this.handleError)
    );
  }

  handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(error.message));
  }
}
