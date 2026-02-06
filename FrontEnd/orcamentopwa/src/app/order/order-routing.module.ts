import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes, RouterModule } from '@angular/router';
import { LayoultOrderComponent } from './layoult-order/layoult-order.component';
import { ListorderComponent } from './listorder/listorder.component';
import { OrdecrudComponent } from './crud/ordecrud/ordecrud.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';


const routes: Routes = [
    { 
      path: '',
      component: LayoultOrderComponent,
     
      children: [
        { path: '',component: ListorderComponent}, 
        { path: 'add', component: OrdecrudComponent },
        { path: 'edit/:id', component: OrdecrudComponent },
        { path: 'detail/:id', component: OrderDetailComponent },
        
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
export class OrderRoutingModule { }



