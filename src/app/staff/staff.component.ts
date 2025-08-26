
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StaffService } from './service/staff.service';

@Component({
  selector: 'app-staff',
  templateUrl: './staff.component.html',
  styleUrls: ['./staff.component.css']
})
export class StaffComponent implements OnInit {
  staff: any;
  popupMessage: string = '';
  showPopup: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private staffService: StaffService,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.staffService.getStaffById(id).subscribe({
          next: (data) => {
            this.staff = data;
            sessionStorage.setItem('staff', JSON.stringify(data)); // ✅ store
          },
          error: (err) => {
            console.error('Error fetching staff:', err);
          }
        });
      }
    });
  }

  // ✅ Called when user changes radio button
  onStatusChange(newStatus: string) {
    const now = new Date();
    const changedAt =
      `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ` +
      `${now.getHours().toString().padStart(2, '0')}:` +
      `${now.getMinutes().toString().padStart(2, '0')}:` +
      `${now.getSeconds().toString().padStart(2, '0')}`;

    const statusData = {
      staffId: this.staff.staffId,
      status: newStatus,
      changedAt: changedAt
    };

    this.staffService.updateStatus(this.staff.staffId, statusData).subscribe({
      next: () => {
        this.staff.status = newStatus;
        sessionStorage.setItem('staff', JSON.stringify(this.staff));

        // ✅ Show popup
        this.popupMessage = `Status updated to ${newStatus}`;
        this.showPopup = true;
      },
      error: () => {
        this.popupMessage = 'Failed to update status';
        this.showPopup = true;
      }
    });
  }

  // ✅ Close popup
  closePopup() {
    this.showPopup = false;
  }

  // ✅ Logout
  logout() {
    this.staff = null;
    sessionStorage.removeItem('staff');
    localStorage.removeItem('staff');
    this.router.navigate(['landing']);
  }
}
