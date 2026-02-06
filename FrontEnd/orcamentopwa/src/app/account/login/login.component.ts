import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from 'src/app/services/account.service';
import { AlertService } from 'src/app/services/alert.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  form!: FormGroup ;
  loading = false;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private accountService: AccountService,
    private alertService: AlertService
) { }


ngOnInit() {
  this.form = this.formBuilder.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
  });
}

// convenience getter for easy access to form fields
get f() { return this.form.controls; }

onSubmit() {
  this.submitted = true;

  // reset alerts on submit
  this.alertService.clear();

  // stop here if form is invalid
  if (this.form.invalid) {
      return;
  }

  this.loading = true;
  this.accountService.login(this.f.email.value, this.f.password.value)
       .subscribe((data:any)=>{
       // get return url from query parameters or default to home page
       const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
       this.router.navigateByUrl(returnUrl);
    },
     (err)=> {
       
      if (err.error.errors) {
         const errors = err.error.errors ?? err.error;
        Object.keys(errors).forEach(field => {
            errors[field].forEach((message: string) => {
             this.alertService.error(message);
            });
        });   

 
      this.loading = false;
      }else {
        var erro = err.error;
        this.alertService.error(erro);
        this.loading = false;
      }
     }
    );  
  }
}