import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, Subscription } from 'rxjs';
import { Product } from '../models/product';
import { User } from '../models';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private userSubject: BehaviorSubject<User>;
    public product: Observable<Product>;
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
    
    create(product: Product) {
      return this.http.post(`${environment.apiUrl}/v1/Products`, product);
    }
     
    getAll() {
        return this.http.get<Product[]>(`${environment.apiUrl}/v1/Products`);
    }
    
    getById(id: string) {
        return this.http.get<Product>(`${environment.apiUrl}/v1/Products/${id}`);
        
    }
    
    update(id:string, client:Product) {
       
        client.id = id;
       // console.log(caixa);
        return this.http.put(`${environment.apiUrl}/v1/Products/${id}`, client)
            .pipe(map(x => {
              return x;
            }));
    }
    
    delete(id: string) {
        return this.http.delete(`${environment.apiUrl}/v1/Products/${id}`);
    }
    
}
