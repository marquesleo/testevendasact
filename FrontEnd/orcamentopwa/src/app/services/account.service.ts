import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { environment } from '../../environments/environment';
import { User } from '../models/user';
import { Security } from '../utils/security.utils';
import { Subject } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AccountService {


  public $refreshToken = new Subject<boolean>;
  public $refreshTokenReceived = new Subject<boolean>;

    private userSubject: BehaviorSubject<User>;
    public user: Observable<User>;
    localStorage: Storage;

    
    constructor(
        private router: Router,
        private http: HttpClient,
        
    ) {
        
        this.localStorage = window.localStorage;
        var item = JSON.parse(localStorage.getItem('user-vendas') || '{}');
        this.userSubject = new BehaviorSubject<User>(item);
        this.user = this.userSubject.asObservable();

        
    }

    public get userValue(): User {
        return this.userSubject.value;
    }

    

    getCookie(name: string) {
        let ca: Array<string> = document.cookie.split(';');
        let caLen: number = ca.length;
        let cookieName = `${name}=`;
        let c: string;

        for (let i: number = 0; i < caLen; i += 1) {
            c = ca[i].replace(/^\s+/g, '');
            if (c.indexOf(cookieName) == 0) {
                return c.substring(cookieName.length, c.length);
            }
        }
        return '';
    }

    private refreshTokenTimeout;

    

    private stopRefreshTokenTimer() {
        clearTimeout(this.refreshTokenTimeout);
    }

    setCookie(name: string, value: string, expireDays: number,
             path: string = '') {
        let d:Date = new Date();
        d.setTime(d.getTime() + expireDays * 24 * 60 * 60 * 1000);
        let expires:string = `expires=${d.toUTCString()}`;
        let cpath:string = path ? `; path=${path}` : '';
        document.cookie = `${name}=${value}; ${expires}${cpath}`;
    }

    login(email:String, password:String) {
            
       var email: String = email;
       var password: String = password;
       return this.http.post<User>(`${environment.apiUrl}/v1/auth/login`, { email, password })
            .pipe(          
                map(user => {
                        console.log(user);
                    if (user && user.accessToken){
                        // store user details and jwt token in local storage to keep user logged in between page refreshes
                        this.setUser(user,user.accessToken);
                        this.userSubject.next(user);
                       
                     
                    }
                return user;
            }
          )
        );
    }
  

    logout() {
     
        Security.clear();
        this.stopRefreshTokenTimer();
        var user: User = new User();
        this.userSubject.next(user);
        this.router.navigate(['/account/login']);
    }

      setUser(User:User, token:string){
        Security.set(User,token);
        this.router.navigate(['/']);
      }

     register(user: User) {
        return this.http.post(`${environment.apiUrl}/v1/users`, user);
    }

     getAll() {
        return this.http.get<User[]>(`${environment.apiUrl}/v1/users`);
     }

     getById(id: string) {
        return this.http.get<User>(`${environment.apiUrl}/v1/users/${id}`);
     }

    update(id:string, params:any) {
        return this.http.put(`${environment.apiUrl}/v1/users/${id}`, params)
            .pipe(map(x => {
                // update stored user if the logged in user updated their own record
                if (id == this.userValue.id) {
                    // update local storage
                    const user = { ...this.userValue, ...params };
                    localStorage.setItem('vendas', JSON.stringify(user));

                    // publish updated user to subscribers
                    this.userSubject.next(user);
                }
                return x;
            }));
    }

    delete(id: string) {
        return this.http.delete(`${environment.apiUrl}/v1/users/${id}`)
            .pipe(map(x => {
                // auto logout if the logged in user deleted their own record
                if (id == this.userValue.id) {
                    this.logout();
                }
                return x;
            }));
    }
}