import { NgModule,  } from '@angular/core';
import { ReactiveFormsModule,  FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BranchRoutingModule } from './branch-routing.module';
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatTabsModule } from '@angular/material/tabs';
import { LayoutBranchComponent } from './layout-branch/layout-branch.component';
import { ListbranchComponent } from './listbranch/listbranch.component';
import { TableComponent } from './listbranch/table/table.component';
import { BranchcrudComponent } from './crud/branchcrud/branchcrud.component'; 
import { BranchDetailComponent } from './branch-detail/branch-detail.component';



@NgModule({
    imports: [
        CommonModule,
        ReactiveFormsModule,
        BranchRoutingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatRadioModule,
        NgxPaginationModule,
        MatTabsModule

    ],
    declarations: [

     LayoutBranchComponent,
     ListbranchComponent,
     TableComponent,
     BranchcrudComponent,
     BranchDetailComponent
          

  ]
})
export class BranchModule { }