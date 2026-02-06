import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first, map, switchMap } from 'rxjs';
import { Categoria } from 'src/app/models/categoria';
import { CtApagar } from 'src/app/models/ctapagar';
import { SubCategoria } from 'src/app/models/subcategoria';
import { AlertService } from 'src/app/services/alert.service';
import { ApagarService } from 'src/app/services/apagar.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import { SubCategoriaService } from 'src/app/services/subcategoria.service';

@Component({
  selector: 'app-desfazerpagamento',
  templateUrl: './desfazerpagamento.component.html',
  styleUrls: ['./desfazerpagamento.component.css']
})
export class DesfazerpagamentoComponent implements OnInit {

   form: FormGroup;
    busy: any = false;
    apagar:CtApagar;
    categoria: Categoria;
    subcategoria: SubCategoria;
    loading = false;
    submitted = false;
    id: number;
  
    constructor(private apagarService: ApagarService, 
                private categoriaService: CategoriaService,
                private subcategoriaService: SubCategoriaService,
                private formBuilder: FormBuilder,
                private route: ActivatedRoute,
                private router: Router,
                private alertService: AlertService
    ) { }
  
    get f() { return this.form.controls; }
  
    ngOnInit(): void {
  
  
      const hoje = new Date().toISOString().substring(0, 10);
      this.form = this.formBuilder.group({
             dt_baixa: [hoje, Validators.required],
            valor: [0, Validators.compose([
                       Validators.required,
                       Validators.min(0.01)  // ou o mínimo que desejar
                  ])]
       });
  
     this.route.paramMap
    .pipe(
      map(params => Number(params.get('id'))),
      switchMap(id => {
        this.id = id;
        return this.apagarService.getById(id);
      }),
      first()
    )
    .subscribe(x => {
      this.apagar = x;
      const dt_baixa = x.dt_vencimento
        ? new Date(x.dt_vencimento).toISOString().substring(0, 10)
        : hoje;
      this.getDetalheDaCategoria(x.categoria, x.cod_sub_categoria);
      this.form.patchValue({ dt_baixa, valor: x.valor });
    });
    }
  
  
  getSubCategoria(categoriaId:number,subcategoria:number) {
    if (subcategoria) {
    this.subcategoriaService.getById(categoriaId,subcategoria)
     .subscribe(
      {
        next: (subcategoria: SubCategoria) => {
        this.subcategoria = subcategoria;
       },
       error: error => {
           var erro = error.error;
           this.alertService.error(erro.message);
       }
     });
    }
   }
  
   getDetalheDaCategoria(categoriaId:number,subcategoria?:number) {
     this.categoriaService.getById(categoriaId)
     .subscribe(
      {
        next: (categoria: Categoria)=> {
        this.categoria = categoria;
         if (categoria && subcategoria !== undefined && subcategoria > 0) {
            this.getSubCategoria(categoria.codigo,subcategoria)
         }
       },
       error: error => {
         var erro = error.error;
         this.alertService.error(erro.message);
       }
  
  
     });
   }
  
  onSubmit() {
      this.submitted = true;
      this.alertService.clear();
     
  
      this.loading = true;
      this.apagar.valor = this.form.get('valor')?.value;
       this.apagar.dt_baixa = this.form.get('dt_baixa')?.value;
  
      this.apagarService.desfazer(this.apagar.codigo)
        .pipe(first())
        .subscribe({
            next: () => {
                this.alertService.success('Pagamento desfeito', { keepAfterRouteChange: true });
                 this.router.navigate(['/apagar'], { relativeTo: this.route });
            },
            error: error => {
                var erro = error.error;
                this.alertService.error(erro.message);
                this.loading = false;
            }
        });
  }

}
