import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class LandingPageService {

  constructor(private http: HttpClient) { }
  private apiUrl="http://localhost:3333/staff/join";

  public getAllStatus() {
    return this.http.get(this.apiUrl);
  }

  
}
