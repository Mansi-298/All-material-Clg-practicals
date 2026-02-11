import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  errorMessage: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    if (this.auth.login(this.credentials)) {
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage = 'Invalid credentials';
    }
  }
}
