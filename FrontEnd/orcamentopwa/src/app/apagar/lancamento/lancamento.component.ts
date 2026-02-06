import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first, map, switchMap } from 'rxjs';
import { Categoria } from 'src/app/models/categoria';
import { Conta } from 'src/app/models/conta';
import { SubCategoria } from 'src/app/models/subcategoria';
import { AlertService } from 'src/app/services/alert.service';
import { ApagarService } from 'src/app/services/apagar.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import { ContaService } from 'src/app/services/conta.service';
import { SubCategoriaService } from 'src/app/services/subcategoria.service';
import { CondicaoDePagamento } from 'src/app/models/condicaodepagamento';
import { Cartao } from 'src/app/models/cartao';
import { TipoDeDocumento } from 'src/app/models/tipodedocumento';
import { parcela } from 'src/app/models/parcela';
import { CondicaodepagamentoService } from 'src/app/services/condicaodepagamento.service';
import { TipoDeDocumentoService } from 'src/app/services/tipo-de-documento.service';
import { CartaoService } from 'src/app/services/cartao.service';
import { CtApagar } from 'src/app/models/ctapagar';

@Component({
  selector: 'app-lancamento',
  templateUrl: './lancamento.component.html',
  styleUrls: ['./lancamento.component.css']
})
export class LancamentoComponent implements OnInit {

  form: FormGroup;
  id: number;
  isAddMode: boolean;
  isBaixaPagamento:boolean;
  isOptionSelected:boolean = false;
  dataLancamento: Date;
  loading = false;
  submitted = false;
  ValorSelecionado: number = 0;
  ParcelaSelecionada: number = 0;


  contas: Conta[] = [];
  categorias: Categoria[] = [];
  subcategorias: SubCategoria[] = [];
  condicoesdepagamentos: CondicaoDePagamento[]=[];
  cartoes: Cartao[] = [];
  parcelas:parcela[] = [];
  tipodedocumentos:TipoDeDocumento[] = [];
  condPagtos:CondicaoDePagamento[]=[];
  tpDocumentos:TipoDeDocumento[]=[];
  situacaoGlobal: string | undefined = undefined;
  dt_baixaGlobal?:Date;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private apagarService: ApagarService,
    private categoriaService:CategoriaService,
    private subCategoriaService:SubCategoriaService,
    private contaService: ContaService,
    private condpagtoService:CondicaodepagamentoService,
    private tpDocumentoService:TipoDeDocumentoService,
    private cartaoService:CartaoService,
    private alertService: AlertService

) {}
  get f() { return this.form.controls; }

  ngOnInit(): void {

    this.dataLancamento = new Date();


    this.id = this.route.snapshot.params['id'];
    var categoria = this.categoriaService.get();
     categoria.forEach((c:any)=> {
      const ocategoria:Categoria = new Categoria();
      ocategoria.codigo = c.codigo;
      ocategoria.descricao = c.descricao;
      ocategoria.ativo = c.ativo;
      ocategoria.usuario = c.usuario;
      this.categorias.push(ocategoria);
     }) ;

    this.isAddMode = !this.id;
   
    const hoje = new Date().toISOString().substring(0, 10);
    this.form = this.formBuilder.group({
      conta: [0,Validators.compose([
          Validators.required
       ])],
       dt_emissao:    [hoje, Validators.required],
       dt_vencimento: [hoje, Validators.required],
       categoria: [null,Validators.compose([
          Validators.required
       ])],
       cod_sub_categoria: [{ value: null}],
       condicao_pagamento: [{ value: null}],
       tp_documento: [{ value: null}],
       cartao: [{ value: null}],
       observacao: ['',Validators.compose([
        Validators.minLength(0),
        Validators.maxLength(100),
        Validators.required

       ])],
       valor: [0,Validators.compose([
        Validators.minLength(1),
        Validators.required
       ])],
       parcela: [0,Validators.compose([
        Validators.minLength(1),
        Validators.required
       ])],
       operacao: ['D',Validators.compose([
        Validators.minLength(1),
        Validators.required
       ])],
       repetirValores: [false],

  });

   //this.form.get('subcategoria')?.setValue(null);
  this.form.get('categoria')?.valueChanges
  .pipe(

      map(categoria => this.categorias.filter(c => c.codigo == categoria)),
      map(categorias => categorias && categorias.length > 0 ? categorias[0].codigo :0),
      switchMap((categoriaId: number) =>
        this.subCategoriaService.getAll(categoriaId)),



   ).subscribe(subCategorias =>
     this.subcategorias = subCategorias
    );

   var conta =  this.contaService.get();
    conta.forEach( (c:any) => {

      const conta:Conta = new Conta();
      conta.codigo = c.codigo;
      conta.descricao = c.descricao;
      conta.ativo = c.ativo;
      conta.usuario = c.usuario;
      this.contas.push(conta);

    });

    var cartoes =  this.cartaoService.get();
    cartoes.forEach( (c:any) => {

      const cartao:Cartao = new Cartao();
      cartao.codigo = c.codigo;
      cartao.descricao = c.descricao;
      cartao.situacao = c.situacao;
      this.cartoes.push(cartao);

    });

    var condicaoDePagamento =  this.condpagtoService.get();

    condicaoDePagamento.forEach( (c:any) => {

      const condpgto:CondicaoDePagamento = new CondicaoDePagamento();
      condpgto.codigo = c.codigo;
      condpgto.descricao = c.descricao;
      condpgto.situacao = c.situacao;
      this.condPagtos.push(condpgto);

    });

    var tpDocumento =  this.tpDocumentoService.get();
    tpDocumento.forEach( (c:any) => {

      const tpDocumento:TipoDeDocumento = new TipoDeDocumento();
      tpDocumento.codigo = c.codigo;
      tpDocumento.descricao = c.descricao;
      tpDocumento.situacao = c.situacao;
      this.tipodedocumentos.push(tpDocumento);

    });

    if (!this.isAddMode) {
      this.apagarService.getById(this.id)
          .pipe(first())
          .subscribe(x => {
            const dataFormatada = new Date(x.dt_emissao).toISOString().substring(0, 10);
            const dataVencimento = new Date(x.dt_vencimento).toISOString().substring(0, 10);
            this.form.patchValue({ ...x, dt_emissao: dataFormatada, dt_vencimento: dataVencimento });
            
              this.situacaoGlobal = x.situacao;
              this.dt_baixaGlobal = x.dt_baixa;

          }

          );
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

  this.loading = true;
    if (this.isAddMode) {
         this.createContasAPagar();
      } else {
         this.updateContasAPagar();  //
     }
}



CriarParcelas(event: string) {
  var valor = this.form.value.valor;

  if (!this.form.value.repetirValores && this.form.value.parcela != 0) {
    valor = this.form.value.valor / this.form.value.parcela;
  }

  this.parcelas = [];

  var mes: number = 1;
  
  for (let index = 0; index < this.form.value.parcela; index++) {
   var novaData: Date;
   var dataAtual: Date =  this.form.value.dt_vencimento;  
    if (index === 0) {
      dataAtual = new Date(this.form.value.dt_vencimento);
      novaData = new Date(dataAtual);
     
    } else {
      novaData = new Date(dataAtual);
     
      dataAtual = new Date(this.parcelas[index - 1].dt_vencimento);
       novaData.setMonth(dataAtual.getMonth() + 1); // Incrementar 1 mês
    }

    

    // Obter a data em formato 'YYYY-MM-DD'
    const hoje = novaData.toISOString().split('T')[0];

    var oparcela: parcela = { dt_vencimento: hoje, valor: valor };
    this.parcelas.push(oparcela);

    mes++;
  }

  console.log(this.parcelas);
}



 convertToISO(date: string): string {
  const [day, month, year] = date.split('-');
  return `${year}-${month}-${day}`;
}


private updateContasAPagar() {
   var contasAPagar: CtApagar = {
    codigo: 0,
    usuario: 0,
    operacao: '',
    conta_apagar: 0,
    observacao: '',
    valor: 0,
    dt_emissao: new Date(),
    dt_vencimento: new Date(),

    conta: 0,
    categoria: 0,
    sub_categoria: 0,
    cod_sub_categoria:0,
    cartao: 0,
    condicao_pagamento: 0,
    tp_documento: 0,
    parcelas: [],
    situacao: '',
  };
  console.log(this.form.value);
  contasAPagar.observacao = this.form.value.observacao;
  contasAPagar.valor = this.form.value.valor;
  contasAPagar.dt_emissao = this.form.value.dt_emissao,
  contasAPagar.dt_vencimento = this.form.value.dt_vencimento,
  contasAPagar.conta = this.form.value.conta;
  contasAPagar.categoria = this.form.value.categoria;
  contasAPagar.sub_categoria = this.form.value.cod_sub_categoria;
  contasAPagar.cod_sub_categoria = this.form.value.cod_sub_categoria;
  contasAPagar.cartao = this.form.value.cartao;
  contasAPagar.condicao_pagamento = this.form.value.condicao_pagamento;
  contasAPagar.tp_documento = this.form.value.tp_documento;
  contasAPagar.parcelas = this.parcelas;
  contasAPagar.situacao = this.situacaoGlobal;
  contasAPagar.codigo = this.id ;
  contasAPagar.dt_baixa = this.dt_baixaGlobal;
 
this.apagarService.update(contasAPagar.codigo,  contasAPagar)
      .pipe(first())
      .subscribe({
          next: () => {
              this.alertService.success('Contas a Pagar alterada', { keepAfterRouteChange: true });
              this.router.navigate(['../../'], { relativeTo: this.route });
          },
          error: error => {
              this.alertService.error(error);
              this.loading = false;
          }
      });



}

private createContasAPagar() {
  var contasAPagar: CtApagar = {
    codigo: 0,
    usuario: 0,
    operacao: '',
    conta_apagar: 0,
    observacao: '',
    valor: 0,
    dt_emissao: new Date(),
    dt_vencimento: new Date(),
    conta: 0,
    categoria: 0,
    sub_categoria: 0,
    cod_sub_categoria:0,
    cartao: 0,
    condicao_pagamento: 0,
    tp_documento: 0,
    parcelas: [],
    situacao: '',
   };
  
  contasAPagar.observacao = this.form.value.observacao;
  contasAPagar.valor = this.form.value.valor;
  contasAPagar.dt_emissao = this.form.value.dt_emissao,
  contasAPagar.dt_vencimento = this.form.value.dt_vencimento,
  contasAPagar.conta = this.form.value.conta;
  contasAPagar.categoria = this.form.value.categoria;
  if (this.form.value.cod_sub_categoria.value !== null)
    contasAPagar.sub_categoria = this.form.value.cod_sub_categoria;
  else 
    contasAPagar.sub_categoria = 0;
   
  if ( this.form.value.cartao.value !== null)
   contasAPagar.cartao = this.form.value.cartao;
  else
   contasAPagar.cartao = 0;
  
  if (this.form.value.condicao_pagamento.value !== null)
    contasAPagar.condicao_pagamento = this.form.value.condicao_pagamento;
  else
    contasAPagar.condicao_pagamento = 0;

  if (this.form.value.tp_documento.value !== null)
    contasAPagar.tp_documento = this.form.value.tp_documento;
  else 
    contasAPagar.tp_documento = 0;

  contasAPagar.parcelas = this.parcelas;
  contasAPagar.situacao = 'AP';


  this.apagarService.create(contasAPagar)
      .pipe(first())
      .subscribe({
          next: () => {
              this.alertService.success('Contas a Pagar lançada', { keepAfterRouteChange: true });
              this.router.navigate(['../../'], { relativeTo: this.route });
          },
          error: error => {
               var erro = error.error;

              this.alertService.error(erro.message);
              this.loading = false;
          }
      });

}

}
