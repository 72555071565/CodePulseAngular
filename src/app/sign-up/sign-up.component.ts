import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthServiceService } from '../services/auth-service.service';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-sign-up',
  standalone: true, // optional if you're using standalone components
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css'] // ✅ fixed here
})
export class SignUpComponent {
  constructor(private authService:AuthServiceService){}


}
