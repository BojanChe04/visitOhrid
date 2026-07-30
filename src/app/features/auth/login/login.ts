import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth-service';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  async onSubmit() {
    this.errorMessage = '';
    this.loading = true;

    try {
      await this.authService.signIn(this.email, this.password);
      this.router.navigate(['/']);
    } catch (err: any) {
      this.errorMessage = err.message || 'Invalid email or password.';
    } finally {
      this.loading = false;
    }
  }
}
