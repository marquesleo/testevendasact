import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { Product } from 'src/app/models/product';
import { AlertService } from 'src/app/services/alert.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-productcrud',
  templateUrl: './productcrud.component.html',
 
})
export class ProductcrudComponent implements OnInit {

  form: FormGroup;
     id: string;
     isAddMode: boolean;
     loading = false;
     submitted = false;
     product : Product;
    
 
   constructor(
       private formBuilder: FormBuilder,
       private route: ActivatedRoute,
       private router: Router,
       private productService: ProductService,
       private alertService: AlertService
   ) {}
    get f() { return this.form.controls; }
 
   ngOnInit(): void {
     this.id = this.route.snapshot.params['id'];
      this.isAddMode = !this.id;
 
       this.form = this.formBuilder.group({
             name: ['',Validators.compose([
             Validators.minLength(0),
             Validators.maxLength(250),
             Validators.required
     
            ])],
          
     
       });
 
       if (!this.isAddMode) {
        this.productService.getById(this.id)
           .pipe(first())
           .subscribe(x => {
              this.form.patchValue({ ...x });
           });
        }
      }
 
 
      onSubmit() {
          this.submitted = true;
      
      //reset alerts on submit
          this.alertService.clear();
      
      // stop here if form is invalid
          if (this.form.invalid) {
             return;
          }
      
          this.product = new Product();
          this.product.name = this.form.value.name;
                   
          this.loading = true;
          if (this.isAddMode) {
               this.create();
            } else {
                this.update();
           }
      }
      
      
      private create() {
               
        this.productService.create(this.product)
            .pipe(first())
            .subscribe({
                next: () => {
                    this.alertService.success('Product inserted', { keepAfterRouteChange: true });
                  
             this.form.reset({
                name: '',
              
               });
      
              this.form.markAsPristine();
              this.form.markAsUntouched();
              this.submitted = false; 
              this.loading = false;
                },
                error: error => {
                    var erro = error.error;
                    this.alertService.error(erro.message);
                    this.loading = false;
                }
            });
      
      }
      
      private update() {
          
        this.productService.update(this.id, this.product)
          .pipe(first())
          .subscribe({
              next: () => {
                  this.alertService.success('Product Updated!', { keepAfterRouteChange: true });
                  this.router.navigate(['../../'], { relativeTo: this.route });
              },
              error: error => {
                   var erro = error.error;
      
                    this.alertService.error(erro);
                   
                  this.loading = false;
              }
          });
      }
 

}
