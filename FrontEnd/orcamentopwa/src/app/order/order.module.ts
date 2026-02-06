import { NgModule,  } from '@angular/core';
import { ReactiveFormsModule,  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatTabsModule } from '@angular/material/tabs';
import { NgxCurrencyModule } from 'ngx-currency';
import { LayoultOrderComponent } from './layoult-order/layoult-order.component';
import { OrderRoutingModule } from './order-routing.module'; 
import { RouterModule } from '@angular/router';
import { TableComponent } from './listorder/table/table.component';
import { ListorderComponent } from './listorder/listorder.component';
import { OrdecrudComponent } from './crud/ordecrud/ordecrud.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';

@NgModule({
    imports: [
      CommonModule,
      ReactiveFormsModule,
      OrderRoutingModule,
      FormsModule,
      MatDatepickerModule,
      MatFormFieldModule,
      MatRadioModule,
      NgxCurrencyModule,
      NgxPaginationModule,
      MatTabsModule,
      RouterModule,

    ],
    declarations: [

     LayoultOrderComponent,
     ListorderComponent,
     TableComponent,
     OrdecrudComponent,
     OrderDetailComponent

  ]
})
export class OrderModule { }
