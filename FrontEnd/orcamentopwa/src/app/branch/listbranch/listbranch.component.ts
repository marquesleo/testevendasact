import { Component, OnInit } from '@angular/core';
import { Branch } from 'src/app/models/branch';
import { AlertService } from 'src/app/services/alert.service';
import { BranchService } from 'src/app/services/branch.service';

@Component({
  selector: 'app-listbranch',
  templateUrl: './listbranch.component.html',
  styleUrls: ['./listbranch.component.css']
})
export class ListbranchComponent implements OnInit {

      branchs:Branch[] = [];
      busy: boolean = false;
      paginaAtual = 1;
    
      constructor( private branchService: BranchService,
                   private alertService: AlertService) { }
    
      ngOnInit(): void {
        
        this.efetuarConsulta();
      }    
    
    
      efetuarConsulta() {
        this.busy = true;
      
         this.branchService.getAll().subscribe(
          dados => {
    
           if (dados == null){
              this.branchs =[];
           } else
            {           
             this.branchs = dados;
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
