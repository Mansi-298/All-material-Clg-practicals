import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'user_auth';
  private users: User[] = [];

  constructor(private http: HttpClient) {
    // In a real app, we wouldn't store users locally
    // This is just for demonstration purposes
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      this.users = JSON.parse(storedUsers);
    }
  }

  register(name: string, email: string, password: string): Observable<any> {
    // In a real app, we'd call an API
    // For demo, we'll just store the user locally
    
    // Check if email already exists
    const userExists = this.users.some(user => user.email === email);
    if (userExists) {
      return throwError(() => new Error('User already exists'));
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password // In a real app, never store plain passwords
    };
    
    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));
    
    return of({ success: true });
  }

  login(email: string, password: string): Observable<any> {
    // In a real app, we'd call an API
    // For demo, we'll just check local storage
    
    const user = this.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return throwError(() => new Error('Invalid credentials'));
    }
    
    // Store user info in local storage (except password)
    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userWithoutPassword));
    
    return of(userWithoutPassword);
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.STORAGE_KEY);
  }

  getCurrentUser(): User | null {
    const userData = localStorage.getItem(this.STORAGE_KEY);
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  }
}