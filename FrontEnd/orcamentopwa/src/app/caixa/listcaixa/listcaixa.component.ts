import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsultaMovimentacao } from 'src/app/models/consultamovimentacao';
import { Conta } from 'src/app/models/conta';
import { AlertService } from 'src/app/services/alert.service';
import { CaixaService } from 'src/app/services/caixa.service';
import { ContaService } from 'src/app/services/conta.service';

@Component({
  selector: 'app-listcaixa',
  templateUrl: './listcaixa.component.html',
  styleUrls: ['./listcaixa.component.css']
})
export class ListcaixaComponent implements OnInit {

  contas:Conta[] = [];
  busy: boolean = false;
  caixas: ConsultaMovimentacao[];
  paginaAtual = 1;

  constructor( private contaService: ContaService,
               private caixaService: CaixaService,
               private formBuilder:  FormBuilder,
               private route:        ActivatedRoute,
               private router:       Router,
               private alertService: AlertService) { }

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

     // se houver filtro na URL, aplica novamente
    this.route.queryParams.subscribe(params => {
     if (params['conta']) {
      this.efetuarConsulta({ target: { value: params['conta'] } });
      }
    });

  }




  efetuarConsulta(event) {
    this.busy = true;

    if (event.target.value !== 'SELECIONE'){
     var conta:number = event.target.value;


     this.caixaService.getAll(conta).subscribe(
      dados => {

       if (dados == null){
          this.caixas =[];
       } else
        {
          
          this.caixas = dados;

      }
        this.busy = false;
      },
      (err)=> {

        var erro = err.error;

        this.alertService.error(erro.message);
             
        this.busy = false;
       
      }
     );
    }else {
      this.caixas =[];

    }
    this.busy = false;
  }
}
