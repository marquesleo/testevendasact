import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { Branch } from 'src/app/models/branch';
import { AlertService } from 'src/app/services/alert.service';
import { BranchService } from 'src/app/services/branch.service';

@Component({
  selector: 'app-branchcrud',
  templateUrl: './branchcrud.component.html',
  styleUrls: ['./branchcrud.component.css']
})
export class BranchcrudComponent implements OnInit {

     form: FormGroup;
     id: string;
     isAddMode: boolean;
     loading = false;
     submitted = false;
     branch : Branch;
    
 
   constructor(
       private formBuilder: FormBuilder,
       private route: ActivatedRoute,
       private router: Router,
       private branchService: BranchService,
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
        this.branchService.getById(this.id)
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
      
          this.branch = new Branch();
          this.branch.name = this.form.value.name;
                   
       
          this.loading = true;
          if (this.isAddMode) {
               this.create();
            } else {
                this.update();
           }
      }
      
      
      private create() {
         
      
        this.branchService.create(this.branch)
            .pipe(first())
            .subscribe({
                next: () => {
                    this.alertService.success('Branch inserted', { keepAfterRouteChange: true });
                  
             this.form.reset({
                name: '',
                cpf: '',
                email: '',
                phone: ''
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
          
        this.branchService.update(this.id, this.branch)
          .pipe(first())
          .subscribe({
              next: () => {
                  this.alertService.success('Branch Updated!', { keepAfterRouteChange: true });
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
