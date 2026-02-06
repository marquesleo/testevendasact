import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first, map, switchMap } from 'rxjs';
import { Caixa } from 'src/app/models/caixa';
import { Categoria } from 'src/app/models/categoria';
import { Conta } from 'src/app/models/conta';
import { SubCategoria } from 'src/app/models/subcategoria';
import { AlertService } from 'src/app/services/alert.service';
import { CaixaService } from 'src/app/services/caixa.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import { ContaService } from 'src/app/services/conta.service';
import { SubCategoriaService } from 'src/app/services/subcategoria.service';

@Component({
  selector: 'app-transferencia',
  templateUrl: './transferencia.component.html',
  styleUrls: ['./transferencia.component.css']
})
export class TransferenciaComponent implements OnInit {

    form: FormGroup;
    id: number;
    isAddMode: boolean;
    dataLancamento: Date;
    loading = false;
    submitted = false;
    caixaCredito : Caixa;
    caixaDebito  : Caixa;
    contasDebito: Conta[] = [];
    contasCredito:Conta[] =[];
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
        contaDebito: [0,Validators.compose([
           Validators.required
        ])],
         contaCredito: [0,Validators.compose([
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
       this.contasDebito.push(conta);
       this.contasCredito.push(conta);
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
 
     this.caixaCredito = new Caixa();
     this.caixaCredito.historico = this.form.value.historico;
     this.caixaCredito.valor = this.form.value.valor;
     this.caixaCredito.dt_lancto = this.form.value.dt_lancto,
     this.caixaCredito.conta = this.form.value.contaCredito;
     this.caixaCredito.categoria = this.form.value.categoria;

     if (this.form.value.sub_categoria.value !== null)
       this.caixaCredito.sub_categoria = this.form.value.sub_categoria;
     else 
       this.caixaCredito.sub_categoria =0;
       this.caixaCredito.operacao = 'C';

     //debito  
     this.caixaDebito = new Caixa();
     this.caixaDebito.historico = this.form.value.historico;
     this.caixaDebito.valor = this.form.value.valor;
     this.caixaDebito.dt_lancto = this.form.value.dt_lancto,
     this.caixaDebito.conta = this.form.value.contaDebito;
     this.caixaDebito.categoria = this.form.value.categoria;

     if (this.form.value.sub_categoria.value !== null)
      this.caixaDebito.sub_categoria = this.form.value.sub_categoria;
     else 
      this.caixaDebito.sub_categoria =0;

     this.caixaDebito.operacao = 'D';

     this.loading = true;
   
     this.createMovimento();
    
 }
 
 
 private createMovimento() {
    var incluido : boolean = false;
  
   this.caixaService.create(this.caixaDebito)
       .pipe(first())
       .subscribe({
           next: () => {
             incluido = true; 
           },
           error: error => {
               incluido = false;
               var erro = error.error;
 
               this.alertService.error(erro.message);
              
              
               this.loading = false;
           }
       });
 

   this.caixaService.create(this.caixaCredito)
       .pipe(first())
       .subscribe({
           next: () => {
              incluido = true;
              
               if (incluido){
                   this.alertService.success('Tranferência Feita', { keepAfterRouteChange: true });
                   this.router.navigate(['../'], { relativeTo: this.route });
                   this.loading = false;
                }


           },
           error: error => {
              incluido = false;
               var erro = error.error;
                this.alertService.error(erro.message);
                this.loading = false;
           }
       });
 
      

 }
 
 
 }
 