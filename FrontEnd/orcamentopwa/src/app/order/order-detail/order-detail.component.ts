import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { DialogService } from 'src/app/componentes/confirm/dialog.service';
import { ItemOrder } from 'src/app/models/itemOrder';
import { Order } from 'src/app/models/order';
import { AlertService } from 'src/app/services/alert.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent implements OnInit {

  public busy: any = false;
  public order:Order;
  public items: ItemOrder[] = [];
 
 
   constructor(private orderService: OrderService,
               private activeRoute:ActivatedRoute,
               private alertService: AlertService,
               private router: Router,
               private route: ActivatedRoute,
               private dialogService: DialogService ) { }
 
   ngOnInit(): void {
     this.getDetalhes();
   }
 
   OpenDialog(id:string) {
     this.dialogService.confirmDialog({
       tittle: 'Exclusão',
       message:'Do you want to delete this record?',
       confirmText:'yes',
       cancelText:'no',
      }).subscribe((yes) => {
       if (yes) this.delete(id);
     });
   }
 
   delete(id:string):void{
     this.order.isDeleting = true;
     this.orderService.delete(id)
     .pipe(first())
     .subscribe({
         next: () => {
              this.alertService.success("Registro incluído com sucesso!!");
            },
             error: error => {
                  this.alertService.error(error);
                  this.busy = false;
             },
             complete: ()=> {
                this.busy = false;
                this.order.isDeleting = false;
                this.router.navigate(['../../'], { relativeTo: this.route });
              }
       });
  }
 
 
   Voltar(){
     
     this.router.navigate(['../'], { relativeTo: this.route });
   }
 
 
 
   getDetalhes(){
     this.busy = true;
     const id: string = this.activeRoute.snapshot.params['id'];

     this.orderService.getById(id).subscribe((order:Order) => {
         
        
      this.order = order;
           if (order ) {
            this.items = [];
            this.items.push(...order.itemOrders);
           }
           this.busy = false;
        
       },
      (err)=> {
         this.busy = false;
         this.alertService.error(err);
      }
   );
  } 
  
 
  
 

}
