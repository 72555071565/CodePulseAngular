import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { loginRequest } from '../interfaces/loginRequest';
import { AuthServiceService } from '../services/auth-service.service';
import { Router, RouterLink } from '@angular/router';
import { ApiResponse } from '../interfaces/ApiResponse';

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf, RouterLink] , //FormsModule we use for tdf
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private authService:AuthServiceService,private router: Router) {}
  onSubmit(form: NgForm) {
    debugger
    if (form.valid) {
      const loginData: loginRequest = {
        username: form.value.username,
        password: form.value.password
      };
     this.authService.checkCredential(loginData).subscribe({
      next: (response:ApiResponse) => {
        console.log("✅ Successfully Logged In", response);
        this.authService.storeToken(response.result.token,response.result.user.name);
        this.router.navigate(['/dasboard']);
      },
      error: (err) => {
        console.error("❌ Login Failed", err);
      }
     })
    } else {
      console.log("Form not valid");
    }
  }

}
