import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: any = null;

  constructor() {}

  register(user: any) {
    // In a real app, you would send this data to a backend server
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUser = user;
  }

  login(credentials: any) {
    const storedUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (storedUser.username === credentials.username && storedUser.password === credentials.password) {
      this.currentUser = storedUser;
      return true;
    }
    return false;
  }

  getCurrentUser() {
    return this.currentUser || JSON.parse(localStorage.getItem('currentUser') || 'null');
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }
}
