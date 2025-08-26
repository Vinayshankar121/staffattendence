
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginPageService } from './service/login-page.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  id: string = ''; // changed from number to string
  password: string = '';
  errorMsg: string = '';

  constructor(private loginService: LoginPageService, private router: Router) {}

  onSubmit() {
    this.errorMsg = '';

    const numericId = Number(this.id); // convert string to number

    if (isNaN(numericId)) {
      this.errorMsg = 'Please enter a valid numeric ID';
      return;
    }

    this.loginService.login(numericId, this.password).subscribe({
      next: (res: any) => {
        if (typeof res === 'string' && res.includes('Login Successful')) {
          this.router.navigate(['/staff'], { queryParams: { id: numericId } });
        } else {
          this.errorMsg = 'Invalid id or password';
        }
      },
      error: () => {
        this.errorMsg = 'Invalid id or password';
      }
    });
  }
}


