import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username: string = "";
  password: string = "";
  confirmPassword : string ="";
  role: string = "";
  error2:string='';
  

  login(){
    this.authService.login(this.username , this.password , this.role).subscribe(
      (data)=>{
        console.log(data);
        const token = data.headers.get('Authorization');
        console.log('Token:' , token);
        if(token){  
          console.log("Reaching the if block inside the auth login")
          localStorage.setItem('token' , token);
          if(this.role === 'ADMIN'){
            this.router.navigate(['/admin']);
      
          }
          else if (this.role === 'ORGANIZER') {
            this.router.navigate(['/organizer']);
          }
          
          // else if(){
          //   //   this.error2 = "Invalid username or password or role";
          //   //   this.router.navigate(['/error', this.error2]);
          //   // }  
          }
        // else{
        //   this.error2 = "Invalid username or password or role";
        //   this.router.navigate(['/error', this.error2]);

        // }


      },err=>{
        this.error2= "Invalid username or password or role";
        
      }


    );

    // if(this.role === 'ADMIN'){
    //   this.router.navigate(['/admin']);

    // }
    // else if (this.role === 'ORGANIZER') {
    //             this.router.navigate(['/organizer']);
    //           }
    // else{
    //   this.error2 = "Invalid username or password or role";
    //   this.router.navigate(['/error', this.error2]);
    // }          

  }

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    console.log('init login');
  }

}
