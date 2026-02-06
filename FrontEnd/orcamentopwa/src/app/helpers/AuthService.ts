import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, map, mapTo, Observable, tap } from "rxjs";
import { environment } from "src/environments/environment";
import { Token } from "../models/token";
import { User } from "../models";
import { Security } from "../utils/security.utils";

@Injectable({ providedIn: 'root' })
export class AuthService {


 private userSubject: BehaviorSubject<User>;
 public user: Observable<User>;
 localStorage: Storage;
private accessToken: string | null = null;

  constructor(private http: HttpClient) {
     this.localStorage = window.localStorage;
        var item = JSON.parse(localStorage.getItem('user-vendas') || '{}');
        this.userSubject = new BehaviorSubject<User>(item);
        this.user = this.userSubject.asObservable();

  }

  getAccessToken() {
    return this.userValue.accessToken;
  }

  setAccessToken(token: string) {
   // this.accessToken = token;
  }

 public get userValue(): User {
        return this.userSubject.value;
    }

  setUser(token:string){
    var user = this.userValue;
    user.accessToken = token;
    
    Security.set(user,token);
       
  }


  refreshToken(): Observable<void> {
  const tokenModel: Token = {
    accesstoken: this.userValue.accessToken,
    
  };

  return this.http.post<Token>(
    `${environment.apiUrl}/V1/Usuario/refresh`,
    tokenModel).pipe(
    map(user => {

      this.setUser(user.accesstoken);
      // this.startRefreshTokenTimer(); // descomente se necessário
      return; // ou: return void 0;
    })
  );
}

}