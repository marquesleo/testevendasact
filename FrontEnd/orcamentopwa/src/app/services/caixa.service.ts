import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NgxIndexedDBService } from 'ngx-indexed-db';
import { BehaviorSubject, fromEvent, merge, Observable, of, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { OnlineOfflineService } from '../helpers/online-offline.service';
import { User } from '../models';
import { Caixa } from '../models/caixa';
import { ConsultaMovimentacao } from '../models/consultamovimentacao';
import { TotalDeCreditoEDebito } from '../models/totalDeCreditoEDebito';
import { TotalPorMesDasContas } from '../models/totalPorMesDasContas';

@Injectable({
  providedIn: 'root'
})
export class CaixaService {
 
  private userSubject: BehaviorSubject<User>;
  public caixa: Observable<Caixa>;
  networkStatus: boolean = false;
  networkStatus$: Subscription = Subscription.EMPTY;
  isOnline: boolean;
  isOffline: boolean;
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
    this.networkStatus$.unsubscribe();
  }

create(caixa: Caixa) {
  
    caixa.usuario = this.userValue.id;
   
      return this.http.post(`${environment.apiUrl}/v1/Movimentacao`, caixa);
    
}

getAll(conta:number) {
    return this.http.get<ConsultaMovimentacao[]>(`${environment.apiUrl}/v1/Movimentacao/ObterTodosPorConta/${conta}/15`);
}

getContaQueTemMaiorMovimentacaoPorUsuario() {
   const usuario = this.userValue.id;
  return this.http.get<number>(`${environment.apiUrl}/v1/Movimentacao/ObterContaQueTemMaiorMovimentacao/${usuario}`);
}

getTotalDoMes(conta:number,operacao:string,validarTransferencia:boolean) {
  
  return this.http.get<number>(`${environment.apiUrl}/v1/Movimentacao/ObterTotalDoMes?conta=${conta}"&operacao=${operacao}"&validaTransferencia=${validarTransferencia}`);
}


getTotalDeCreditoEDebitoDoUsuarioDaContaMaisMovimentada() {
   const usuario = this.userValue.id;
  return this.http.get<TotalDeCreditoEDebito>(`${environment.apiUrl}/v1/Movimentacao/ObterCreditoEDebitoDoUsuarioComMaiorConta?usuario=${usuario}`);
}

getObterMovimentacoesDasContas() {
   const usuario = this.userValue.id;
  return this.http.get<TotalPorMesDasContas[]>(`${environment.apiUrl}/v1/Movimentacao/ObterMovimentacoesDasContas?usuario=${usuario}&desconsiderarTransferencia=true&considerarContasAtivas=true`);
}


getById(id: number) {
    return this.http.get<Caixa>(`${environment.apiUrl}/v1/Movimentacao/${id}`);
    
}

update(id:number, caixa:Caixa) {
    caixa.usuario = this.userValue.id;
    caixa.codigo = id;
   // console.log(caixa);
    return this.http.put(`${environment.apiUrl}/v1/Movimentacao/${id}`, caixa)
        .pipe(map(x => {
            // update stored user if the logged in user updated their own record
           
            return x;
        }));
}

delete(id: number) {
    return this.http.delete<boolean>(`${environment.apiUrl}/v1/Movimentacao/${id}`);
}

}
