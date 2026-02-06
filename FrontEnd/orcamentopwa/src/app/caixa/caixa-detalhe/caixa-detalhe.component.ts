import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DialogService } from 'src/app/componentes/confirm/dialog.service';
import { Caixa } from 'src/app/models/caixa';
import { Categoria } from 'src/app/models/categoria';
import { ConsultaMovimentacao } from 'src/app/models/consultamovimentacao';
import { SubCategoria } from 'src/app/models/subcategoria';
import { AlertService } from 'src/app/services/alert.service';
import { CaixaService } from 'src/app/services/caixa.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import { SubCategoriaService } from 'src/app/services/subcategoria.service';

@Component({
  selector: 'app-caixa-detalhe',
  templateUrl: './caixa-detalhe.component.html',
  styleUrls: ['./caixa-detalhe.component.css']
})
export class CaixaDetalheComponent implements OnInit {

  constructor(private caixaService: CaixaService, 
              private categoriaService: CategoriaService,
              private subcategoriaService: SubCategoriaService,
              private activeRoute:ActivatedRoute, 
              private alertService: AlertService,
              private router: Router,
              private route: ActivatedRoute,
              private dialogService: DialogService
  ) { }

  public busy: any = false;
  public caixa: Caixa;
  public categoria: Categoria;
  public subcategoria: SubCategoria;

  ngOnInit(): void {
     this.getDetalhesDoCaixa();
  }

  OpenDialog(codigo:number) {
    this.dialogService.confirmDialog({
      tittle: 'Exclusão',
      message:'Deseja excluir registro?',
      confirmText:'Sim',
      cancelText:'Não',
     }).subscribe((yes) => {
      if (yes) this.deleteCaixa(codigo);
    });
  }

  Voltar(){
    let NovoUrl: string = `/caixas`;
    NovoUrl = '/caixas';
     this.router.navigate([NovoUrl]);
  }


  deleteCaixa(codigo:number) {
    this.caixaService.delete(codigo)
    .subscribe(
      {
        next:(success: boolean)=> {
          
           if (success) {
              this.alertService.success('Movimento Excluído', { keepAfterRouteChange: true });
              this.router.navigate(['../../'], { relativeTo: this.route });
           }
        },
         error: error => {
          this.alertService.error(error);
          this.busy = false;
        }
      }
    );
  } 
  getDetalhesDoCaixa(){
    this.busy = true;
    const codigo: number = this.activeRoute.snapshot.params['codigo'];
   
    this.caixaService.getById(codigo)
    .subscribe(
     { 
        next: (caixa: Caixa) => {
          this.caixa = caixa;
          if (caixa) {
           this.getDetalheDaCategoria(caixa.categoria, caixa.sub_categoria);
          }
      },
      error: error => {
          this.alertService.error(error);
          this.busy = false;
      }
    }
   );
 }


 getSubCategoria(categoriaId:number,subcategoria:number) {
  this.subcategoriaService.getById(categoriaId,subcategoria)
   .subscribe(
    {
      next: (subcategoria: SubCategoria) => {
      this.subcategoria = subcategoria;
     },
     error: error => {
      this.alertService.error(error);
     } 
   });

 }

 getDetalheDaCategoria(categoriaId:number,subcategoria:number) {
   this.categoriaService.getById(categoriaId)
   .subscribe(
    {
      next: (categoria: Categoria)=> {
      this.categoria = categoria;
       if (categoria && subcategoria > 0) {
          this.getSubCategoria(categoria.codigo,subcategoria)
       }
     },
     error: error => {
      this.alertService.error(error);
     } 
     

   });

 }

}
