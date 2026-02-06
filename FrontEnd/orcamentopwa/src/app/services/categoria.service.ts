import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User } from '../models';
import { Categoria } from '../models/categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private userSubject: BehaviorSubject<User>;
  public categoria: Observable<Categoria>;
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



getAll() {
   console.log(this.userValue);
    var usuario = this.userValue?.id;
    return this.http.get<Categoria[]>(`${environment.apiUrl}/v1/Categoria/obtertodasporusuario?usuario=${usuario}&somenteAtivos=true`);
}

getById(id: number) {
    return this.http.get<Categoria>(`${environment.apiUrl}/v1/Categoria/${id}`);
}

update(id:number, categoria:Categoria) {
    categoria.usuario = this.userValue?.Id;
    categoria.codigo = id;
    return this.http.put(`${environment.apiUrl}/v1/Categoria/${id}`, categoria)
        .pipe(map(x => {
            return x;
        }));
}

delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/v1/categoria/${id}`)
        .pipe(map(x => {
           return x;
        }));
}


get():Observable<any[]> {
    var Categorias:Observable<Categoria[]>;
    const data = localStorage.getItem('categoria');

    if (!data)
    {
        Categorias = this.getAll();
        Categorias.subscribe( c =>  {
                   if (c.length > 0)
                       this.add(c);
                 });
     }else
     Categorias = JSON.parse(data);


     return Categorias;
}

private add(categoria:Categoria[]){
  localStorage.setItem('categoria',JSON.stringify(categoria));
}

public static Update(categoria:Categoria){
    localStorage.setItem('categoria',JSON.stringify(categoria));
}

public static Clear(){
    localStorage.clear();
}


}
