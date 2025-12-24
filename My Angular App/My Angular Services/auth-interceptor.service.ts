import { HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthInterceptorService implements HttpInterceptor {

  intercept(req: HttpRequest<any>,next : HttpHandler ){
    const token = localStorage.getItem('token');
    console.log(token);
    if(token){
      const cloned = req.clone({
        headers : req.headers.set('Authorization' , token)
      });
      console.log(cloned);
      return next.handle(cloned);
    }
    return next.handle(req);
  }

  constructor() { }
}