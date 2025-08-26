import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class LoginPageService {
  apiUrl = "http://localhost:1111/auth/login";

  constructor(private http: HttpClient) { }

  login(id: number, password: string) {
    return this.http.post(this.apiUrl, { id, password }, { responseType: 'text' }  );
  }
}
