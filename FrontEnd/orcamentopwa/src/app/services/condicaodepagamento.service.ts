import { Injectable } from '@angular/core';
import { CondicaoDePagamento } from '../models/condicaodepagamento';
import { User } from '../models';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CondicaodepagamentoService {

  private userSubject: BehaviorSubject<User>;
  public condpgto: Observable<CondicaoDePagamento>;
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

create(condpgto: CondicaoDePagamento) {
  
   //condpgto.usuario = this.userValue?.id;
  
    return this.http.post(`${environment.apiUrl}/v1/CondicaoDePagamento`, condpgto);
}

private getAll() {
    
    return this.http.get<CondicaoDePagamento[]>(`${environment.apiUrl}/v1/CondicaoDePagamento/obtertodas`);
}

getById(id: number) {
    return this.http.get<CondicaoDePagamento>(`${environment.apiUrl}/v1/CondicaoDePagamento/${id}`);
    
}

update(id:number, condpgto:CondicaoDePagamento) {
      
   
    
  condpgto.codigo = id;
    return this.http.put(`${environment.apiUrl}/v1/CondicaoDePagamento/${id}`, condpgto)
        .pipe(map(x => {
            // update stored user if the logged in user updated their own record
           
            return x;
        }));
}

delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/v1/CondicaoDePagamento/${id}`)
        .pipe(map(x => {
           
            return x;
        }));
}

 get():Observable<any[]> {
    var Contas:Observable<CondicaoDePagamento[]>;
    const data = localStorage.getItem('condicaodepagamento');
   
    if (!data)
    {
       Contas = this.getAll();
       Contas.subscribe( c =>  {
        console.log(c);
                   if (c.length > 0)
                       this.add(c);
                 });
     }else 
      Contas = JSON.parse(data);
       
    
     return Contas;   
}



public add(condpgto: CondicaoDePagamento[]){
  localStorage.setItem('condicaodepagamento',JSON.stringify(condpgto));
}

public static Update(condpgto:CondicaoDePagamento){
    localStorage.setItem('condicaodepagamento',JSON.stringify(condpgto));
}

public static Clear(){
    localStorage.clear();
}
}
