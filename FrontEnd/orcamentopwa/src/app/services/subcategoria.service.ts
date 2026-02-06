import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User } from '../models';
import { SubCategoria } from '../models/subcategoria';

@Injectable({
  providedIn: 'root'
})
export class SubCategoriaService {

  private userSubject: BehaviorSubject<User>;
  public subCategoria: Observable<SubCategoria>;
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

public getAll(categoria:number) {
  console.log(categoria);
    return this.http.get<SubCategoria[]>(`${environment.apiUrl}/v1/SubCategoria/ObterPorCategoria/${categoria}`);
}

public getById(categoria:number, subCategoria:number) {
  
    return this.http.get<SubCategoria>(`${environment.apiUrl}/v1/SubCategoria?categoria=${categoria}&subgrupo=${subCategoria}`);
}

public static Update(subCategoria:SubCategoria){
  localStorage.setItem('subcategoria',JSON.stringify(subCategoria));
}

public static Clear(){
  localStorage.clear();
}

}
