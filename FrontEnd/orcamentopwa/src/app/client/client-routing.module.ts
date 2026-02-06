import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes, RouterModule } from '@angular/router';
import { LayoutClientComponent } from './layout-client/layout-client.component';
import { ListclientComponent } from './listclient/listclient.component';
import { ClientcrudComponent } from './crud/clientcrud/clientcrud.component';
import { ClientDetailComponent } from './client-detail/client-detail.component';


const routes: Routes = [
    { 
      path: '',
      component: LayoutClientComponent,
     children: [
       { path: '',component: ListclientComponent}, 
       { path: 'add', component: ClientcrudComponent },
       { path: 'edit/:id', component: ClientcrudComponent },
       { path: 'detail/:id', component: ClientDetailComponent },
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
export class ClientRoutingModule { }



