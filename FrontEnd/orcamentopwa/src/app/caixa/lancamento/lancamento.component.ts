import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Caixa } from 'src/app/models/caixa';
import { AlertService } from 'src/app/services/alert.service';
import { CaixaService } from 'src/app/services/caixa.service';
import { first, map, switchMap, tap } from 'rxjs/operators';
import { CategoriaService } from 'src/app/services/categoria.service';
import { SubCategoriaService } from 'src/app/services/subcategoria.service';
import { ContaService } from 'src/app/services/conta.service';
import { Conta } from 'src/app/models/conta';
import {  empty, Observable } from 'rxjs';
import { Categoria } from 'src/app/models/categoria';
import { SubCategoria } from 'src/app/models/subcategoria';


@Component({
  selector: 'app-lancamento',
  templateUrl: './lancamento.component.html',
  styleUrls: ['./lancamento.component.css']

})
export class LancamentoComponent implements OnInit {

  form: FormGroup;
  id: number;
  isAddMode: boolean;
  dataLancamento: Date;
  loading = false;
  submitted = false;
  caixa : Caixa;
  contas: Conta[] = [];
  categorias: Categoria[] = [];
  subcategorias: SubCategoria[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private caixaService: CaixaService,
    private categoriaService:CategoriaService,
    private subCategoriaService:SubCategoriaService,
    private contaService: ContaService,
    private alertService: AlertService
) {}


   // convenience getter for easy access to form fields
  get f() { return this.form.controls; }

  ngOnInit(): void {

    this.dataLancamento = new Date();


    this.id = this.route.snapshot.params['codigo'];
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
       dt_lancto: [hoje, Validators.required],
       categoria: [null,Validators.compose([
          Validators.required
       ])],
       sub_categoria: [{ value: null}],
       historico: ['',Validators.compose([
        Validators.minLength(0),
        Validators.maxLength(100),
        Validators.required

       ])],
       valor: [0,Validators.compose([
        Validators.minLength(1),
        Validators.required
       ])],
       operacao: ['D',Validators.compose([
        Validators.minLength(1),
        Validators.required
       ])],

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

    if (!this.isAddMode) {
      this.caixaService.getById(this.id)
          .pipe(first())
          .subscribe(x => {
            const dataFormatada = new Date(x.dt_lancto).toISOString().substring(0, 10);
            this.form.patchValue({ ...x, dt_lancto: dataFormatada });
              //console.log(this.form);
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

    this.caixa = new Caixa();
    this.caixa.historico = this.form.value.historico;
    this.caixa.valor = this.form.value.valor;
    this.caixa.dt_lancto = this.form.value.dt_lancto,
    this.caixa.conta = this.form.value.conta;
    this.caixa.categoria = this.form.value.categoria;
    if (this.form.value.sub_categoria.value !== null)
      this.caixa.sub_categoria = this.form.value.sub_categoria;
    else 
      this.caixa.sub_categoria =0;
    this.caixa.operacao = this.form.value.operacao;
    this.loading = true;
    if (this.isAddMode) {
         this.createMovimento();
      } else {
          this.updateMovimento();
     }
}


private createMovimento() {
   

  this.caixaService.create(this.caixa)
      .pipe(first())
      .subscribe({
          next: () => {
              this.alertService.success('Movimento Lançado', { keepAfterRouteChange: true });
              const hoje = new Date().toISOString().substring(0, 10);
               this.form.reset({
          conta: 0,
          dt_lancto: hoje,
          categoria: null,
          sub_categoria: null,
          historico: '',
          valor: 0,
          operacao: 'D'
        });

        this.form.markAsPristine();
        this.form.markAsUntouched();
        this.submitted = false; // opcional: volta o estado de "não enviado"
        this.loading = false;
          },
          error: error => {
              var erro = error.error;
              this.alertService.error(erro.message);
              this.loading = false;
          }
      });

}

private updateMovimento() {
    
  this.caixaService.update(this.id, this.caixa)
    .pipe(first())
    .subscribe({
        next: () => {
            this.alertService.success('Movimento Alterado com sucesso!', { keepAfterRouteChange: true });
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
