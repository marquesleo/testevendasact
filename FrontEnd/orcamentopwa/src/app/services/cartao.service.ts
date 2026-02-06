import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { User } from '../models';
import { Cartao } from '../models/cartao';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartaoService {

  private userSubject: BehaviorSubject<User>;
  public conta: Observable<Cartao>;
  public user: Observable<User>;
  localStorage: Storage;
  constructor(
      private http: HttpClient
  ) 
  {
    this.localStorage = window.localStorage;
    var item = JSON.parse(localStorage.getItem('user-orcamento') || '{}');
    this.userSubject = new BehaviorSubject<User>(item);
    this.user = this.userSubject.asObservable();
  }

  public get userValue(): any {
    return this.userSubject.value;
}

create(cartao: Cartao) {
  return this.http.post(`${environment.apiUrl}/v1/Cartao`, cartao);
}

private getAll() {
  
    return this.http.get<Cartao[]>(`${environment.apiUrl}/v1/Cartao/obtertodos`);
}

getById(id: number) {
    return this.http.get<Cartao>(`${environment.apiUrl}/v1/Cartao/${id}`);
    
}

update(id:number, cartao:Cartao) {
      
   
   
  cartao.codigo = id;
    return this.http.put(`${environment.apiUrl}/v1/Cartao/${id}`, cartao)
        .pipe(map(x => {
            // update stored user if the logged in user updated their own record
           
            return x;
        }));
}

delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/v1/Cartao/${id}`)
        .pipe(map(x => {
           
            return x;
        }));
}




 get():Observable<any[]> {
    var Contas:Observable<Cartao[]>;
    const data = localStorage.getItem('cartao');
   
    if (!data)
    {
       Contas = this.getAll();
       Contas.subscribe( c =>  {
                   if (c.length > 0)
                       this.add(c);
                 });
     }else 
      Contas = JSON.parse(data);
       
    
     return Contas;   
}



public add(cartoes: Cartao[]){
  localStorage.setItem('cartao',JSON.stringify(cartoes));
}

public static Update(cartao:Cartao){
    localStorage.setItem('conta',JSON.stringify(cartao));
}

public static Clear(){
    localStorage.clear();
}
}
