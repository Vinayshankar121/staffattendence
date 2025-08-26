
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StaffService {
  private apiUrl = 'http://localhost:3333/staff';
  private statusApiUrl = 'http://localhost:2222/status'; // 👈 PUT API for status update
  
  constructor(private http: HttpClient) {}

  getStaffById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // ✅ Update status by staffId
  updateStatus(id: number, statusData: any): Observable<any> {
    return this.http.put(`${this.statusApiUrl}/${id}`, statusData);
  }
}
