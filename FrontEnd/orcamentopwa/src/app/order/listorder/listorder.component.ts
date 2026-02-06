import { Component, OnInit } from '@angular/core';
import { Order } from 'src/app/models/order';
import { AlertService } from 'src/app/services/alert.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-listorder',
  templateUrl: './listorder.component.html',
  
})
export class ListorderComponent implements OnInit {

     orders:Order[] = [];
     busy: boolean = false;
     paginaAtual = 1;
   
     constructor( private orderService: OrderService,
                  private alertService: AlertService) { }
   
     ngOnInit(): void {
       this.efetuarConsulta()
     }
    
     efetuarConsulta() {
       this.busy = true;
     
        this.orderService.getAll().subscribe(
         dados => {
   
          if (dados == null){
             this.orders =[];
          } else
           {           
            this.orders = dados;
           }
           this.busy = false;
         },
         (err)=> {
   
           var erro = err.error;
   
           this.alertService.error(erro.message);
                
           this.busy = false;
          
         }
        );
       
       this.busy = false;
     }
 
   }

