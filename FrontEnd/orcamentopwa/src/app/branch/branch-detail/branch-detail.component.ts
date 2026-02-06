import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService } from 'src/app/componentes/confirm/dialog.service';
import { Branch } from 'src/app/models/branch';
import { AlertService } from 'src/app/services/alert.service';
import { BranchService } from 'src/app/services/branch.service';

@Component({
  selector: 'app-branch-detail',
  templateUrl: './branch-detail.component.html',
  styleUrls: ['./branch-detail.component.css']
})
export class BranchDetailComponent implements OnInit {

  constructor(private branchService: BranchService, 
                private activeRoute:ActivatedRoute, 
                private alertService: AlertService,
                private router: Router,
                private route: ActivatedRoute,
                private dialogService: DialogService
      ) { }
    
      public busy: any = false;
      public branch: Branch;
        
      ngOnInit(): void {
         this.getDetailBranch();
      }
    
      OpenDialog(id:string) {
        this.dialogService.confirmDialog({
          tittle: 'Delete',
          message:'Do you want to delete record?',
          confirmText:'yes',
          cancelText:'no',
         }).subscribe((yes) => {
          if (yes) this.deleteClient(id);
        });
      }
    
      Voltar(){
        let NovoUrl: string = `/branchs`;
        NovoUrl = '/branchs';
         this.router.navigate([NovoUrl]);
      }
    
    
      deleteClient(id:string) {
        this.branchService.delete(id)
        .subscribe(
          {
            next:(success)=> {
                      
                  this.alertService.success('Branch Deleted', { keepAfterRouteChange: true });
                  this.router.navigate(['../../'], { relativeTo: this.route });
               
            },
             error: error => {
              this.alertService.error(error);
              this.busy = false;
            }
          }
        );
      } 
      
      getDetailBranch(){
        this.busy = true;
        const id: string = this.activeRoute.snapshot.params['id'];
       
        this.branchService.getById(id)
        .subscribe(
         { 
            next: (branch: Branch) => {
              this.branch = branch;
             
          },
          error: error => {
              this.alertService.error(error);
              this.busy = false;
          }
        }
       );
     }

}
