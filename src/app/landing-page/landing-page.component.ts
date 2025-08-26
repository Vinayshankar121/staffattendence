import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { LandingPageService } from './service/landing-page.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  status: any[] = [];
  filteredStatus: any[] = [];
  searchText: string = "";
  filterType: string = 'all';

  constructor(private landingPageService: LandingPageService, private router: Router) { }

  ngOnInit() {
    this.landingPageService.getAllStatus().subscribe(
      (response: any) => {
        this.status = response.map((property: any) => property);
        this.filteredStatus = [...this.status];
        // Optionally sort by last updated descending
        this.status.sort((a, b) => new Date(b[4]).getTime() - new Date(a[4]).getTime());
        console.log('Status data:', this.status);
      },
      (error) => {
        console.error('Error fetching status data:', error);
      }
    );
  }

  // Get last updated time (latest among staff)
  getLastUpdatedTime(): string {
    if (!this.status.length) return '--';
    const latest = this.status.reduce((max, staff) => {
      const t = new Date(staff[4]).getTime();
      return t > max ? t : max;
    }, 0);
    if (!latest) return '--';
    const date = new Date(latest);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  // Count available staff
  getAvailableCount(arr?: any[]): number {
    const list = arr || this.status;
    return list.filter(staff => staff[5] === 'Available').length;
  }

  // Count not available staff
  getNotAvailableCount(arr?: any[]): number {
    const list = arr || this.status;
    return list.filter(staff => staff[5] === 'NotAvailable').length;
  }

  // Set filter type and filter data
  setFilter(type: string) {
    this.filterType = type;
    this.filterData();
  }

  // Search and filter by status
  filterData() {
    const search = this.searchText.toLowerCase();
    let filtered = this.status.filter(staff =>
      (staff[0] && staff[0].toLowerCase().includes(search)) ||
      (staff[1] && staff[1].toLowerCase().includes(search)) ||
      (staff[2] && staff[2].toLowerCase().includes(search)) ||
      (staff[3] && staff[3].toLowerCase().includes(search)) ||
      (staff[4] && staff[4].toLowerCase().includes(search))
    );
    if (this.filterType === 'available') {
      filtered = filtered.filter(staff => staff[5] === 'Available');
    } else if (this.filterType === 'notavailable') {
      filtered = filtered.filter(staff => staff[5] === 'NotAvailable');
    }
    this.filteredStatus = filtered;
  }

  // Get initials from staff name
  getInitials(name: string): string {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length === 1) return parts[0].substring(0, 3).toUpperCase();
    return parts.map(p => p[0]).join('').substring(0, 3).toUpperCase();
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
