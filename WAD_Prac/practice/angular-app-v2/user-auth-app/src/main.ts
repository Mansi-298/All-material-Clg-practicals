import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { AuthService } from './app/services/auth.service';
import { AuthGuard } from './app/guards/auth.guard';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter([
      { path: '', redirectTo: '/home', pathMatch: 'full' },
      { path: 'home', loadComponent: () => import('./app/home/home.component').then(m => m.HomeComponent) },
      { path: 'login', loadComponent: () => import('./app/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./app/register/register.component').then(m => m.RegisterComponent) },
      { path: 'profile', loadComponent: () => import('./app/profile/profile.component').then(m => m.ProfileComponent), canActivate: [AuthGuard] },
      { path: '**', redirectTo: '/home' }
    ]),
    AuthService,
    AuthGuard
  ]
}).catch(err => console.error(err));