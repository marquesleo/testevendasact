import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes, RouterModule } from '@angular/router';
import { LayoultProductComponent } from './layoult-product/layoult-product.component';
import { ListproductComponent } from './listproduct/listproduct.component';
import { ProductcrudComponent } from './crud/productcrud/productcrud.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';


const routes: Routes = [
    { 
      path: '',
      component: LayoultProductComponent,
      children: [
       { path: '',component: ListproductComponent}, 
       { path: 'add', component: ProductcrudComponent },
       { path: 'edit/:id', component: ProductcrudComponent },
       { path: 'detail/:id', component: ProductDetailComponent },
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
export class ProductRoutingModule { }



