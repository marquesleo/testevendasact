import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { Cartao } from 'src/app/models/cartao';
import { consultaapagarview } from 'src/app/models/consultaapagarview';
import { Conta } from 'src/app/models/conta';
import { AlertService } from 'src/app/services/alert.service';
import { ApagarService } from 'src/app/services/apagar.service';
import { CartaoService } from 'src/app/services/cartao.service';
import { ContaService } from 'src/app/services/conta.service';


@Component({
  selector: 'app-baixaremlote',
  templateUrl: './baixaremlote.component.html',
  styleUrls: ['./baixaremlote.component.css']
})
export class BaixaremloteComponent implements OnInit {

  constructor( private formBuilder: FormBuilder,
                private route: ActivatedRoute,
                private router: Router,
                private alertService: AlertService,
                private apagarService: ApagarService,
                private contaService:ContaService,
                private cartaoService:CartaoService) { }

                

  paginaAtual: number=0;
  busy: boolean=false;
  contasAPagar: consultaapagarview[] = [];
  contas: Conta[] = [];
  cartoes: Cartao[]= [];
  contaSelecionada: number = 0;
  cartaoSelecionado: number=0;
  dataInicial: Date;
  dataFinal: Date;
  submitted = false;
  loading = false;
  form: FormGroup;
  get f() { return this.form.controls; }

  ngOnInit(): void {

    const hoje = new Date().toISOString().substring(0, 10);
    this.dataInicial  = new Date(hoje);
    this.dataFinal = new Date(hoje);

    this.form = this.formBuilder.group({
               dt_baixa: [hoje, Validators.required],
              
      });


     var conta =  this.contaService.get();
         conta.forEach( (c:any) => {

      const conta:Conta = new Conta();
      conta.codigo = c.codigo;
      conta.descricao = c.descricao;
      conta.ativo = c.ativo;
      conta.usuario = c.usuario;
      this.contas.push(conta);

    });

    var cartao =  this.cartaoService.get();
         cartao.forEach( (c:any) => {

      const cartao:Cartao = new Cartao();
      cartao.codigo = c.codigo;
      cartao.descricao = c.descricao;
      cartao.situacao = c.ativo;
     
      this.cartoes.push(cartao);

    });
  }

total: number = 0;

calcularTotal(): void {
  this.total = this.contasAPagar
    .reduce((acc, item) => acc + (item.valor || 0), 0);
  
}

onSubmit() {
    this.submitted = true;
    this.alertService.clear();
    if (this.form.invalid) {
       return;
    }

    this.loading = true;
    var contaAPagarSelecionada: consultaapagarview[] = [];
    
      this.contasAPagar.forEach(element => {
        if (element.selecionada)
         contaAPagarSelecionada.push(element);
     });


     if (contaAPagarSelecionada.length == 0) {
       this.alertService.error("Selecione as linhas para baixar!");
        this.submitted = false;
        this.loading = false;
     } else {
   
     var dt_baixa = this.form.get('dt_baixa')?.value;


    const jsonString = JSON.stringify(contaAPagarSelecionada); 

    this.apagarService.baixarEmLote(contaAPagarSelecionada,this.contaSelecionada,dt_baixa)
       .subscribe({
          next: () => {
              this.alertService.success('Contas a Pagar Baixada', { keepAfterRouteChange: true });
              this.router.navigate(['../'], { relativeTo: this.route });
              this.loading = false;
          },
          error: error => {
              var erro = error.error;
              this.alertService.error(erro.message);
              this.loading = false;
          }
      });
    }
}

 inverterMarcacao() {
   this.contasAPagar.forEach(p=> p.selecionada =!p.selecionada);
 }

  filtrar()
  {
    
     this.busy = true;
    
        if (this.contaSelecionada !== 0){
         var conta:number = this.contaSelecionada;
    
    
         this.apagarService.getAllContasParaBaixarEmLote(this.dataInicial,this.dataFinal,this.contaSelecionada,this.cartaoSelecionado)
         .subscribe(
          {
             next: (contas: consultaapagarview[]) => {
               this.contasAPagar = contas;
               this.busy = false;
               this.calcularTotal();
               const hoje = new Date().toISOString().substring(0, 10);
               this.form.patchValue({ hoje });
           },
           error: error => {
               this.alertService.error(error);
               this.busy = false;
           }
         }
        );
        }
      else 
      {
        this.contasAPagar = [];
        this.busy = false;
      }
  }


}
