import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { Routes, RouterModule } from '@angular/router';
import { LayoutBranchComponent } from './layout-branch/layout-branch.component';
import { ListbranchComponent } from './listbranch/listbranch.component';
import { BranchcrudComponent } from './crud/branchcrud/branchcrud.component';
import { BranchDetailComponent } from './branch-detail/branch-detail.component';



const routes: Routes = [
    { 
      path: '',
      component: LayoutBranchComponent,
     children: [
       { path: '',component: ListbranchComponent}, 
       { path: 'add', component: BranchcrudComponent },
       { path: 'edit/:id', component: BranchcrudComponent },
       { path: 'detail/:id', component: BranchDetailComponent },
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
export class BranchRoutingModule { }



