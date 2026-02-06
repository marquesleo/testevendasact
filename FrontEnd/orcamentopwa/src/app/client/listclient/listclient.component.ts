import { Component, OnInit } from '@angular/core';
import { Client } from 'src/app/models/client';
import { AlertService } from 'src/app/services/alert.service';
import { ClientService } from 'src/app/services/client.service';

@Component({
  selector: 'app-listclient',
  templateUrl: './listclient.component.html',
 })
export class ListclientComponent implements OnInit {

    clients:Client[] = [];
    busy: boolean = false;
    paginaAtual = 1;
  
    constructor( private clientService: ClientService,
                 private alertService: AlertService) { }
  
    ngOnInit(): void {
      this.efetuarConsulta()
    }
   
    efetuarConsulta() {
      this.busy = true;
    
       this.clientService.getAll().subscribe(
        dados => {
  
         if (dados == null){
            this.clients =[];
         } else
          {           
           this.clients = dados;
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

