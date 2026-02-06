import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, Subscription } from 'rxjs';
import { User } from '../models';
import { Order } from '../models/order';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { CreateOrder } from '../models/orderRequest';
import { UpdateOrderRequest } from '../models/updateOrderRequest';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private userSubject: BehaviorSubject<User>;
  public product: Observable<Order>;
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
      
      create(order: CreateOrder) {
        return this.http.post(`${environment.apiUrl}/v1/Orders`, order);
      }
       
      getAll() {
          return this.http.get<Order[]>(`${environment.apiUrl}/v1/Orders`);
      }
      
      getById(id: string) {
          return this.http.get<Order>(`${environment.apiUrl}/v1/Orders/${id}`);
          
      }
      
      update(id:string, order:UpdateOrderRequest) {
         
          
         // console.log(caixa);
          return this.http.put(`${environment.apiUrl}/v1/Orders/${id}`, order)
              .pipe(map(x => {
                return x;
              }));
      }
      
      delete(id: string) {
          return this.http.delete(`${environment.apiUrl}/v1/Orders/${id}`);
      }
}
