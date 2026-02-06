import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AccountService } from './account.service'; 
import { User } from '../models';

@Injectable()
export class CustomInterceptor implements HttpInterceptor {

  constructor(private userSrv: AccountService) {}
  isRefreshing = false;
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let loggedUserData: any;
  
    const localData = localStorage.getItem('user-vendas');
    if (localData !== null) {
      loggedUserData = JSON.parse(localData);
    }

   
     var item = JSON.parse(localStorage.getItem('user-vendas') || '{}');
     const userSubject = new BehaviorSubject<User>(item);
    const user = userSubject.asObservable();
    const cloneRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${userSubject.value.accessToken}`
      }
    });

    

    return next.handle(req).pipe(
      catchError((error) => {
        if (
          error instanceof HttpErrorResponse &&
          !req.url.includes('auth/signin') &&
           (error.status === 0 || error.status===401)
        ) {
          return this.handle401Error(req, next);
        }

        return throwError(() => error);
      })
    );
  }

 private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
   
       /* return this.userSrv.refreshToken().pipe(
          switchMap(() => {
            this.isRefreshing = false;

            return next.handle(request);
          }),
          catchError((error) => {
            this.isRefreshing = false;

            if (error.status == '403') {
              //this.eventBusService.emit(new EventData('logout', null));
            }

            return throwError(() => error);
          })
        );*/
      }
    
      return next.handle(request);
  }

}