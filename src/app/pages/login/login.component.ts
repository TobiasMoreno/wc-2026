import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment';

declare var google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    CardModule,
    MessageModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  
  error = '';
  loading = false;

  ngOnInit() {
    // Inicializar Google Identity Services
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.initialize({
        client_id: environment.googleClientId,
        callback: this.handleCredentialResponse.bind(this)
      });
      
      google.accounts.id.renderButton(
        document.getElementById('google-signin-button'),
        { theme: 'outline', size: 'large', width: '100%' }
      );
    }
  }

  async handleCredentialResponse(response: any) {
    try {
      this.loading = true;
      this.error = '';
      
      // Decodificar el JWT de Google
      const payload = JSON.parse(atob(response.credential.split('.')[1]));
      
      const loginData = {
        email: payload.email,
        name: payload.name,
        picture: payload.picture
      };
      
      this.authService.login(loginData).subscribe({
        next: (response) => {
          if (response.success) {
            // Obtener la URL de retorno o usar la página principal
            const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
            this.router.navigate([returnUrl]);
          } else {
            this.error = response.message || 'Error al iniciar sesión';
            this.loading = false;
          }
        },
        error: (error) => {
          console.error('Login error:', error);
          this.error = error.error?.message || 'Error al conectar con el servidor';
          this.loading = false;
        }
      });
    } catch (error) {
      console.error('Error processing Google credential:', error);
      this.error = 'Error al procesar la credencial de Google';
      this.loading = false;
    }
  }
}

