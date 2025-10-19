import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DasboardComponent } from './User/dasboard/dasboard.component';
import { SignUpComponent } from './sign-up/sign-up.component';

export const routes: Routes = [
  {path:"", component:LoginComponent},
  {path:"dasboard", component:DasboardComponent},
  {path:"signUp", component:SignUpComponent}
];
