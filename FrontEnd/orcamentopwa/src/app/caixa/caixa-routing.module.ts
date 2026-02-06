import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes, RouterModule } from '@angular/router';
import { LancamentoComponent } from './lancamento/lancamento.component';
import { LayoutCaixaComponent } from './layout-caixa/layout-caixa.component';
import { ListcaixaComponent } from './listcaixa/listcaixa.component';
import { CaixaDetalheComponent } from './caixa-detalhe/caixa-detalhe.component';
import { TransferenciaComponent } from './transferencia/transferencia.component';

const routes: Routes = [
    { 
      path: '',
      component: LayoutCaixaComponent,
     
      children: [
        { path: '',component: ListcaixaComponent}, 
        { path: 'add', component: LancamentoComponent },
        { path: 'edit/:codigo', component: LancamentoComponent },
        { path: 'detail/:codigo', component: CaixaDetalheComponent },
        { path: 'transferencia', component: TransferenciaComponent}
        
     ]
    }
]

@NgModule({
imports: [RouterModule.forChild(routes)],
exports: [RouterModule],
providers: [
  {provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: {appearance: 'outline'}}
],
schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class CaixaRoutingModule { }



