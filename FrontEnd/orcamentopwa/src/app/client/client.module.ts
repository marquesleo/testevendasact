import { NgModule,  } from '@angular/core';
import { ReactiveFormsModule,  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClientRoutingModule } from './client-routing.module';
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatTabsModule } from '@angular/material/tabs';
import { ListclientComponent } from './listclient/listclient.component';
import { LayoutClientComponent } from './layout-client/layout-client.component';
import { TableComponent } from './listclient/table/table.component';
import { ClientcrudComponent } from './crud/clientcrud/clientcrud.component';
import { ClientDetailComponent } from './client-detail/client-detail.component';


@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        ClientRoutingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatRadioModule,
        NgxPaginationModule,
        MatTabsModule

    ],
    declarations: [

     LayoutClientComponent,
     ListclientComponent,
     TableComponent,
     ClientcrudComponent,
     ClientDetailComponent,
     

  ]
})
export class ClientModule { }