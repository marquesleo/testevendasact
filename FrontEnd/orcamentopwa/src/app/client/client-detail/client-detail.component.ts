import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService } from 'src/app/componentes/confirm/dialog.service';
import { Client } from 'src/app/models/client';
import { AlertService } from 'src/app/services/alert.service';
import { ClientService } from 'src/app/services/client.service';

@Component({
  selector: 'app-client-detail',
  templateUrl: './client-detail.component.html',
 
})
export class ClientDetailComponent implements OnInit {

  constructor(private clientService: ClientService, 
               private activeRoute:ActivatedRoute, 
                private alertService: AlertService,
                private router: Router,
                private route: ActivatedRoute,
                private dialogService: DialogService
    ) { }
  
    public busy: any = false;
    public client: Client;
      
    ngOnInit(): void {
       this.getDetailClient();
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
      let NovoUrl: string = `/clients`;
      NovoUrl = '/clients';
       this.router.navigate([NovoUrl]);
    }
  
  
    deleteClient(id:string) {
      this.clientService.delete(id)
      .subscribe(
        {
          next:(success)=> {
                    
                this.alertService.success('Client Deleted', { keepAfterRouteChange: true });
                this.router.navigate(['../../'], { relativeTo: this.route });
             
          },
           error: error => {
            this.alertService.error(error);
            this.busy = false;
          }
        }
      );
    } 
    
    getDetailClient(){
      this.busy = true;
      const id: string = this.activeRoute.snapshot.params['id'];
     
      this.clientService.getById(id)
      .subscribe(
       { 
          next: (client: Client) => {
            this.client = client;
           
        },
        error: error => {
            this.alertService.error(error);
            this.busy = false;
        }
      }
     );
   }
}
