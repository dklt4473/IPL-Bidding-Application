import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn: boolean = false;

  currentRoute: string;
  

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.authService.isAuthenticated$.subscribe(isAuthenticated => {
      this.isLoggedIn = isAuthenticated;


    });

    this.router.events.subscribe((data)=>{
      this.currentRoute = this.router.url;
    })
  }

  checkIsLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  isOrganizer(): boolean {
    return this.authService.isOrganizer();
  }

  logout(): void {
    localStorage.removeItem('token');
    this.authService.logout();
    this.router.navigate(['']);
  }
}