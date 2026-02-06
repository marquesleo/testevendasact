import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { Client } from 'src/app/models/client';
import { AlertService } from 'src/app/services/alert.service';
import { ClientService } from 'src/app/services/client.service';

@Component({
  selector: 'app-clientcrud',
  templateUrl: './clientcrud.component.html',

})
export class ClientcrudComponent implements OnInit {

    form: FormGroup;
    id: string;
    isAddMode: boolean;
    loading = false;
    submitted = false;
    client : Client;
   

  constructor(
      private formBuilder: FormBuilder,
      private route: ActivatedRoute,
      private router: Router,
      private clientService: ClientService,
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
          cpf: [0,Validators.compose([
            Validators.minLength(0),
            Validators.maxLength(11),
            Validators.required
         ])],
           email: ['',Validators.compose([
            Validators.minLength(0),
            Validators.maxLength(200),
            Validators.required
         ])],
          phone: ['',Validators.compose([
              ])],
    
      });

      if (!this.isAddMode) {
       this.clientService.getById(this.id)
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
     
         this.client = new Client();
         this.client.name = this.form.value.name;
         this.client.cpf = this.form.value.cpf;
         this.client.email = this.form.value.email,
         this.client.phone = this.form.value.phone;
         
      
         this.loading = true;
         if (this.isAddMode) {
              this.createClient();
           } else {
               this.updateClient();
          }
     }
     
     
     private createClient() {
        
     
       this.clientService.create(this.client)
           .pipe(first())
           .subscribe({
               next: () => {
                   this.alertService.success('Client inserted', { keepAfterRouteChange: true });
                 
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
     
     private updateClient() {
         
       this.clientService.update(this.id, this.client)
         .pipe(first())
         .subscribe({
             next: () => {
                 this.alertService.success('Client Updated!', { keepAfterRouteChange: true });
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
