import { NgModule,  } from '@angular/core';
import { ReactiveFormsModule,  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductRoutingModule } from './product-routing.module'; 
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatTabsModule } from '@angular/material/tabs';
import { LayoultProductComponent } from './layoult-product/layoult-product.component';
import { ListproductComponent } from './listproduct/listproduct.component';
import { TableComponent } from './listproduct/table/table.component';
import { ProductcrudComponent } from './crud/productcrud/productcrud.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';

@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        ProductRoutingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatRadioModule,
        NgxPaginationModule,
        MatTabsModule
    ],
    declarations: [
     LayoultProductComponent,
     ListproductComponent,
     TableComponent,
     ProductcrudComponent,
     ProductDetailComponent
    ]
})
export class ProductModule { }