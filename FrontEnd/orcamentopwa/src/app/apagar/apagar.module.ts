import { NgModule,  } from '@angular/core';
import { ReactiveFormsModule,  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LayoutApagarComponent } from './layout-apagar/layout-apagar.component';
import { ApagarRoutingModule } from './apagar-routing.module';
import { ListapagarComponent } from './listapagar/listapagar.component';
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTabsModule } from '@angular/material/tabs';
import { NgxCurrencyModule } from 'ngx-currency';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { TableComponent } from './listapagar/table/table.component';
import { RouterModule } from '@angular/router';
import { LancamentoComponent } from './lancamento/lancamento.component';
import { DetailApagarComponent } from './detail-apagar/detail-apagar.component';
import { BaixapagamentoComponent } from './baixapagamento/baixapagamento.component';
import { DesfazerpagamentoComponent } from './desfazerpagamento/desfazerpagamento.component';
import { BaixaremloteComponent } from './baixaremlote/baixaremlote.component';

@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        ApagarRoutingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatRadioModule,
        NgxCurrencyModule,
        NgxPaginationModule,
        MatTabsModule,
        RouterModule

    ],
    declarations: [

      LayoutApagarComponent,
      ListapagarComponent,
      TableComponent,
      LancamentoComponent,
      DetailApagarComponent,
      BaixapagamentoComponent,
      BaixaremloteComponent,
      DesfazerpagamentoComponent


  ]
})
export class APagarModule { }
