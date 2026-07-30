import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  email = '';
  password = '';
  displayName = '';
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  async onSubmit() {
    this.errorMessage = '';
    this.loading = true;

    try {
      await this.authService.signUp(this.email, this.password, this.displayName);
      this.router.navigate(['/']);
    } catch (err: any) {
      this.errorMessage = err.message || 'Something went wrong. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}
