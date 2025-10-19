import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { loginRequest } from '../interfaces/loginRequest';
import { ApiResponse } from '../interfaces/ApiResponse';
import { Observable } from 'rxjs';
import { registerRequest } from '../interfaces/registerRequest';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  constructor(private http:HttpClient) { }
       url='https://localhost:7240/api/v1/UserAuth';

  storeToken(token:string,username:string){
    localStorage.setItem('jwtToken', token);
    localStorage.setItem('username', username);
  }

  checkCredential(credentials:loginRequest):Observable<ApiResponse>{
      return this.http.post<ApiResponse>(this.url + "/login",credentials)
    }

    register(details:registerRequest):Observable<ApiResponse>{
      return this.http.post<ApiResponse>(this.url + "/register",details)
    }
}
