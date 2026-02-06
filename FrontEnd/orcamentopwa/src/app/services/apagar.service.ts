import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { Caixa } from '../models/caixa';
import { HttpClient } from '@angular/common/http';
import { CtApagar } from '../models/ctapagar';
import { OnlineOfflineService } from '../helpers/online-offline.service';
import { NgxIndexedDBService } from 'ngx-indexed-db';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';
import { consultaapagarview } from '../models/consultaapagarview';

@Injectable({
  providedIn: 'root'
})
export class ApagarService {

  private userSubject: BehaviorSubject<User>;
  public caixa: Observable<CtApagar>;
  public user: Observable<User>;
  localStorage: Storage;



  constructor(
      private http: HttpClient,
        
  )
  {
    this.localStorage = window.localStorage;
    var item = JSON.parse(localStorage.getItem('user-orcamento') || '{}');
    this.userSubject = new BehaviorSubject<User>(item);
    this.user = this.userSubject.asObservable();

  }

  ngOnInit(): void {
  }

  public get userValue(): any {
    return this.userSubject.value;
}


  ngOnDestroy(): void {
  
  }

create(apagar: CtApagar) {
    apagar.usuario = this.userValue.id;

    const json = JSON.stringify(apagar);
    console.log(json);
    return this.http.post(`${environment.apiUrl}/v1/ContasAPagar`, apagar)
      .pipe(map(x => {
            // update stored user if the logged in user updated their own record

            return x;
        }));
}

baixar(apagar:CtApagar) {
  apagar.usuario = this.userValue.id;
  return this.http.post(`${environment.apiUrl}/v1/ContasAPagar/baixar`, apagar);
}


baixarEmLote(apagar:consultaapagarview[], conta:number, dtBaixa:Date) {
  var usuario = this.userValue.id;

  return this.http.post(`${environment.apiUrl}/v1/ContasAPagar/baixaremlote?conta=${conta}&usuario=${usuario}&dtBaixa=${dtBaixa}`, apagar);
}

desfazer(codigo:number) {
 
  return this.http.get<boolean>(`${environment.apiUrl}/v1/ContasAPagar/desfazer/${codigo}`);
}


getAll(conta:number,situacao:string) {
  
    return this.http.get<consultaapagarview[]>(`${environment.apiUrl}/v1/ContasAPagar/ObterContaAPagarPorSituacaoEconta?conta=${conta}&situacao=${situacao}`);
}

getAllContasParaBaixarEmLote(vencimentoInicial:Date,
                            VencimentoFinal:Date,
                            conta:number, 
                            cartao:number) {
  
    return this.http.get<consultaapagarview[]>(`${environment.apiUrl}/v1/contasapagar/obtercontasapagar?conta=${conta}&situacao=${'AP'}&VencimentoInicial=${vencimentoInicial}&VencimentoFinal=${VencimentoFinal}&cartao=${cartao}`);
}


getById(id: number) {
    return this.http.get<CtApagar>(`${environment.apiUrl}/v1/ContasAPagar/${id}`);

}

 update(id:number, conta:CtApagar) {


    conta.usuario = this.userValue?.id;
    conta.codigo = id;
    return this.http.put(`${environment.apiUrl}/v1/ContasAPagar/${id}`, conta)
        .pipe(map(x => {
            // update stored user if the logged in user updated their own record

            return x;
        }));
}

delete(id: number) {
    return this.http.delete(`${environment.apiUrl}/v1/ContasAPagar/${id}`)
        .pipe(map(x => {

            return x;
        }));
}

}
