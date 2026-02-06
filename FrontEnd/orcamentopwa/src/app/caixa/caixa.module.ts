import { NgModule,  } from '@angular/core';
import { ReactiveFormsModule,  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LayoutCaixaComponent } from './layout-caixa/layout-caixa.component';
import { LancamentoComponent } from './lancamento/lancamento.component';
import { CaixaRoutingModule } from './caixa-routing.module';
import { ListcaixaComponent } from './listcaixa/listcaixa.component';
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { CaixaDetalheComponent } from './caixa-detalhe/caixa-detalhe.component';
import { TableComponent } from './listcaixa/table/table.component';
import { MatTabsModule } from '@angular/material/tabs';
import { TransferenciaComponent } from './transferencia/transferencia.component';
import { NgxCurrencyModule } from 'ngx-currency';


@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        CaixaRoutingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatRadioModule,
        NgxPaginationModule,
        MatTabsModule,
         NgxCurrencyModule

    ],
    declarations: [

     LayoutCaixaComponent,
     LancamentoComponent,
     ListcaixaComponent,
     CaixaDetalheComponent,
     TableComponent,
     TransferenciaComponent
    

  ]
})
export class CaixaModule { }
