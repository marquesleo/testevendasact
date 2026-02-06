import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes, RouterModule } from '@angular/router';
import { LayoutApagarComponent } from './layout-apagar/layout-apagar.component';
import { ListapagarComponent } from './listapagar/listapagar.component';
import { LancamentoComponent } from './lancamento/lancamento.component';
import { DetailApagarComponent } from './detail-apagar/detail-apagar.component';
import { BaixapagamentoComponent } from './baixapagamento/baixapagamento.component';
import { DesfazerpagamentoComponent } from './desfazerpagamento/desfazerpagamento.component';
import { BaixaremloteComponent } from './baixaremlote/baixaremlote.component';


const routes: Routes = [
    {
      path: '',
      component: LayoutApagarComponent,

      children: [
        { path: '',component: ListapagarComponent},
        { path: 'add', component: LancamentoComponent },
        { path: 'detail/:id', component: DetailApagarComponent},
        { path: 'edit/:id', component: LancamentoComponent },
        { path: 'baixa/:id', component: BaixapagamentoComponent},
        { path: 'desfazer/:id', component:DesfazerpagamentoComponent},
        { path: 'baixaremlote', component:BaixaremloteComponent}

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
export class ApagarRoutingModule { }



