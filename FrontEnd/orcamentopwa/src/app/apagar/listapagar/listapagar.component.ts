import { Component, OnInit } from '@angular/core';
import { CtApagar } from '../../models/ctapagar';
import { ApagarService } from '../../services/apagar.service';
import { AlertService } from '../../services/alert.service';
import { Conta } from '../../models/conta';
import { ContaService } from '../../services/conta.service';
import { consultaapagarview } from '../../models/consultaapagarview';


@Component({
  selector: 'app-listapagar',
  templateUrl: './listapagar.component.html',
  styleUrls: ['./listapagar.component.css']
})
export class ListapagarComponent implements OnInit {


  contas:Conta[] = [];
  contaSelecionada: number = 0;
  constructor(private apagarService:ApagarService,
              private alertService: AlertService,
              private contaService: ContaService) { }
              
  contasAPagar:consultaapagarview[] = [];
  contasPagas:consultaapagarview[] = [];
  busy: boolean = false;

  paginaAtual = 1;


  ngOnInit(): void {

    var conta =  this.contaService.get();
    conta.forEach( (c:any) => {

      const conta:Conta = new Conta();
      conta.codigo = c.codigo;
      conta.descricao = c.descricao;
      conta.ativo = c.ativo;
      conta.usuario = c.usuario;
      this.contas.push(conta);

    });
  }

  efetuarConsultaContasAPagar() {
    this.busy = true;

    if (this.contaSelecionada !== 0){
     var conta:number = this.contaSelecionada;


     this.apagarService.getAll(conta,'AP')
     .subscribe(
      {
         next: (contas: consultaapagarview[]) => {
           this.contasAPagar = contas;
           this.busy = false;
       },
       error: error => {
           this.alertService.error(error);
           this.busy = false;
       }
     }
    );
    }else {
    this.contasAPagar = [];
    this.busy = false;
    }
  }

  efetuarConsultaContasPagas() {
    this.busy = true;

    if (this.contaSelecionada !== 0){
      var conta:number = this.contaSelecionada;


     this.apagarService.getAll(conta,'PG')
     .subscribe(
      {
         next: (contas: consultaapagarview[]) => {
           this.contasPagas = contas;
           this.busy = false;

       },
       error: error => {
           this.alertService.error(error);
           this.busy = false;
       }
     }
    );
    }else  {
     this.contasPagas = [];
      this.busy = false;
    }
  }

}
