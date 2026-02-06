import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService } from 'src/app/componentes/confirm/dialog.service';
import { Product } from 'src/app/models/product';
import { AlertService } from 'src/app/services/alert.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
 })
export class ProductDetailComponent implements OnInit {

  constructor(private productService: ProductService, 
                 private activeRoute:ActivatedRoute, 
                  private alertService: AlertService,
                  private router: Router,
                  private route: ActivatedRoute,
                  private dialogService: DialogService
      ) { }
    
      public busy: any = false;
      public product: Product;
        
      ngOnInit(): void {
         this.getDetailProduct();
      }
    
      OpenDialog(id:string) {
        this.dialogService.confirmDialog({
        tittle: 'Delete',
            message:'Do you want to delete record?',
            confirmText:'yes',
            cancelText:'no',
         }).subscribe((yes) => {
          if (yes) this.deleteProduct(id);
        });
      }
    
      Voltar(){
        let NovoUrl: string = `/product`;
        NovoUrl = '/product';
         this.router.navigate([NovoUrl]);
      }
    
    
      deleteProduct(id:string) {
        this.productService.delete(id)
        .subscribe(
          {
            next:(success)=> {
                      
                  this.alertService.success('Product Deleted', { keepAfterRouteChange: true });
                  this.router.navigate(['../../'], { relativeTo: this.route });
               
            },
             error: error => {
              this.alertService.error(error);
              this.busy = false;
            }
          }
        );
      } 
      
      getDetailProduct(){
        this.busy = true;
        const id: string = this.activeRoute.snapshot.params['id'];
       
        this.productService.getById(id)
        .subscribe(
         { 
            next: (product: Product) => {
              this.product = product;
             
          },
          error: error => {
              this.alertService.error(error);
              this.busy = false;
          }
        }
       );
     }

}
