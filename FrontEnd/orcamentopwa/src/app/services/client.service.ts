import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, Subscription } from 'rxjs';
import { User } from '../models';
import { Client } from '../models/client';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
 
  private userSubject: BehaviorSubject<User>;
  public client: Observable<Client>;
  networkStatus: boolean = false;
  networkStatus$: Subscription = Subscription.EMPTY;
  
  public user: Observable<User>;
  localStorage: Storage;
 
 
  constructor(
        private http: HttpClient,
    ) 
    {
      this.localStorage = window.localStorage;
      var item = JSON.parse(localStorage.getItem('user-vendas') || '{}');
      this.userSubject = new BehaviorSubject<User>(item);
      this.user = this.userSubject.asObservable();
      
    }
  
    ngOnInit(): void {
           
    }
  
  public get userValue(): any {
      return this.userSubject.value;
  }  
  
  ngOnDestroy(): void {
    this.networkStatus$.unsubscribe();
  }
  
  create(client: Client) {
    return this.http.post(`${environment.apiUrl}/v1/Clients`, client);
  }
   
  getAll() {
      return this.http.get<Client[]>(`${environment.apiUrl}/v1/Clients`);
  }
  
  getById(id: string) {
      return this.http.get<Client>(`${environment.apiUrl}/v1/Clients/${id}`);
      
  }
  
  update(id:string, client:Client) {
     
      client.id = id;
     // console.log(caixa);
      return this.http.put(`${environment.apiUrl}/v1/Clients/${id}`, client)
          .pipe(map(x => {
            return x;
          }));
  }
  
  delete(id: string) {
      return this.http.delete(`${environment.apiUrl}/v1/Clients/${id}`);
  }
  
}
