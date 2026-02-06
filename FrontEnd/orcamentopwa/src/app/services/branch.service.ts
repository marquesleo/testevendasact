import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, Subscription } from 'rxjs';
import { User } from '../models';
import { Branch } from '../models/branch';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BranchService {

  private userSubject: BehaviorSubject<User>;
    public branch: Observable<Branch>;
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
    
    create(branch: Branch) {
      return this.http.post(`${environment.apiUrl}/v1/Branchs`, branch);
    }
     
    getAll() {
        return this.http.get<Branch[]>(`${environment.apiUrl}/v1/Branchs`);
    }
    
    getById(id: string) {
        return this.http.get<Branch>(`${environment.apiUrl}/v1/Branchs/${id}`);
        
    }
    
    update(id:string, branch:Branch) {
       
        branch.id = id;
       // console.log(caixa);
        return this.http.put(`${environment.apiUrl}/v1/Branchs/${id}`, branch)
            .pipe(map(x => {
              return x;
            }));
    }
    
    delete(id: string) {
        return this.http.delete(`${environment.apiUrl}/v1/Branchs/${id}`);
    }
}
