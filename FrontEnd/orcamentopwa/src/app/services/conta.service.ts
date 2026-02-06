import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User } from '../models';
import {  Conta } from '../models/conta';

@Injectable({
  providedIn: 'root'
})
export class ContaService {

  private userSubject: BehaviorSubject<User>;
  public conta: Observable<Conta>;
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

create(conta: Conta) {
  
    conta.usuario = this.userValue?.id;
  
    return this.http.post(`${environment.apiUrl}/v1/Conta`, conta);
}

private getAll() {
    var usuario = this.userValue?.id;
    return this.http.get<Conta[]>(`${environment.apiUrl}/v1/Conta/obterporusuario/${usuario}`);
}

getById(id: number) {
    return this.http.get<Conta>(`${environment.apiUrl}/v1/Conta/${id}`);
    
}

update(id:number, caixa:Conta) {
      
   
    caixa.usuario = this.userValue?.id;
    caixa.codigo = id;
    return this.http.put(`${environment.apiUrl}/v1/Conta/${id}`, caixa)
        .pipe(map(x => {
            // update stored user if the logged in user updated their own record
           
            return x;
        }));
}

delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/v1/Conta/${id}`)
        .pipe(map(x => {
           
            return x;
        }));
}




 get():Observable<any[]> {
    var Contas:Observable<Conta[]>;
    const data = localStorage.getItem('conta');
   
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



public add(contas: Conta[]){
  localStorage.setItem('conta',JSON.stringify(contas));
}

public static Update(conta:Conta){
    localStorage.setItem('conta',JSON.stringify(conta));
}

public static Clear(){
    localStorage.clear();
}


}
