import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User } from 'src/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService implements OnInit {
  private currentUserSubject: BehaviorSubject<string | null>;
  public currentUser: Observable<string | null>;
  public baseUrl= 'https://8080-cbdbfdbbf321846055edeccfaaefdone.premiumproject.examly.io/api/user';
  private userRoleSubject = new BehaviorSubject<string>('');
  userRole$: Observable<string> = this.userRoleSubject.asObservable();
  private isAuthenticatedSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.isAuthenticated());
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  registeredUsers: any[] = [];

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<string | null>(
      localStorage.getItem('currentUser')
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  ngOnInit(): void {
    const localdata = localStorage.getItem('registeredUsers');
    if (localdata != null) {
      this.registeredUsers = JSON.parse(localdata);
    }
  }

  // register(username: string, password: string, role: string): object {
  //   const body: object = { username, password, role };
  //   console.log("**********auth.service.ts**********" + body);
  //   console.log(body);
  //   this.registeredUsers.push(body);

  //   localStorage.setItem('registeredUsers', JSON.stringify(this.registeredUsers));
  //   return body;
  // }

  // login(username: string, password: string, role: string): boolean {
  //   console.log("2.auth.service");
  //   const loginData = { username, password, role };
  //   console.log(loginData);
  //   const isUserExist = this.registeredUsers.find(u => u.username === loginData.username && u.password === loginData.password && u.role === loginData.role);
  //   console.log("3.check if user exist");
  //   console.log(isUserExist);
  //   if (isUserExist) {
  //     localStorage.setItem('currentUser', username);
  //     localStorage.setItem('role', role);
  //     this.currentUserSubject.next(username);
  //     this.userRoleSubject.next(role);
  //     this.isAuthenticatedSubject.next(true);
  //     return true;
  //   } else {
  //     return false;
  //   }
  // }

  register(username: string, password: string, role: string) : Observable<User>{
    let u : User = { username : username , password : password , role : role};
    console.log(u);
    console.log("running");
    return this.http.post<User>(this.baseUrl+"/register" , u);

  }

  login(username: string, password: string, role: string) : Observable<any> {
    let u : User = { username : username , password : password , role : role};
    console.log(u);
    console.log("Login running");
    return this.http.post<any>(this.baseUrl+"/login" , u , {observe: 'response'});
  }

  isLoggedIn(): boolean {
    // console.log(localStorage.getItem('role'));
    return !!localStorage.getItem('role');
  }

  getUserRole(): string | null {
    return localStorage.getItem('role');
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      // console.error(error);
      return of(result as T);
    };
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('role');
    this.currentUserSubject.next(null);
    this.userRoleSubject.next('');
    this.isAuthenticatedSubject.next(false);
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('role');
    // console.log(token);
    return !!token;
  }

  isAdmin(): boolean {
    const token = localStorage.getItem('role');
    // console.log(token);
    return token === 'ADMIN';
  }

  isOrganizer(): boolean {
    const token = localStorage.getItem('role');
    if (token === 'ORGANIZER') {
      // console.log("token:" + token);
      return true;
    }
    return false;
  }
}


