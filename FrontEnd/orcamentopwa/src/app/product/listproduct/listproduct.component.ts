import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/models/product';
import { AlertService } from 'src/app/services/alert.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-listproduct',
  templateUrl: './listproduct.component.html'})
export class ListproductComponent implements OnInit {

      products:Product[] = [];
      busy: boolean = false;
      paginaAtual = 1;
    
      constructor( private productService: ProductService,
                   private alertService: AlertService) { }
    
      ngOnInit(): void {
        this.efetuarConsulta()
      }
      
      efetuarConsulta() {
        this.busy = true;
      
         this.productService.getAll().subscribe(
          dados => {
    
           if (dados == null){
              this.products =[];
           } else
            {           
             this.products = dados;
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
