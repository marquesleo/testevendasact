import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { User } from '../models';
import { TipoDeDocumento } from '../models/tipodedocumento';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TipoDeDocumentoService {

  private userSubject: BehaviorSubject<User>;
  public tipoDeDocumento: Observable<TipoDeDocumento>;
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

create(tpDocumento: TipoDeDocumento) {
  
   //condpgto.usuario = this.userValue?.id;
  
    return this.http.post(`${environment.apiUrl}/v1/TipoDeDocumento`, tpDocumento);
}

private getAll() {
    
    return this.http.get<TipoDeDocumento[]>(`${environment.apiUrl}/v1/TipoDeDocumento/obtertodos`);
}

getById(id: number) {
    return this.http.get<TipoDeDocumento>(`${environment.apiUrl}/v1/TipoDeDocumento/${id}`);
    
}

update(id:number, tpDocumento:TipoDeDocumento) {
      
   
    
  tpDocumento.codigo = id;
    return this.http.put(`${environment.apiUrl}/v1/TipoDeDocumento/${id}`, tpDocumento)
        .pipe(map(x => {
            // update stored user if the logged in user updated their own record
           
            return x;
        }));
}

delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/v1/TipoDeDocumento/${id}`)
        .pipe(map(x => {
           
            return x;
        }));
}

 get():Observable<any[]> {
    var Contas:Observable<TipoDeDocumento[]>;
    const data = localStorage.getItem('tipodepagamento');
   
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



public add(tpDocumento: TipoDeDocumento[]){
  localStorage.setItem('tipodepagamento',JSON.stringify(tpDocumento));
}

public static Update(tpDocumento:TipoDeDocumento){
    localStorage.setItem('tipodepagamento',JSON.stringify(tpDocumento));
}

public static Clear(){
    localStorage.clear();
}
}
