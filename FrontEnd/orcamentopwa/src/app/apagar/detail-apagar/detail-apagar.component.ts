import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs';
import { DialogService } from 'src/app/componentes/confirm/dialog.service';
import { Categoria } from 'src/app/models/categoria';
import { CtApagar } from 'src/app/models/ctapagar';
import { SubCategoria } from 'src/app/models/subcategoria';
import { AlertService } from 'src/app/services/alert.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import { SubCategoriaService } from 'src/app/services/subcategoria.service';
import { ApagarService } from '../../services/apagar.service';

@Component({
  selector: 'app-detail-apagar',
  templateUrl: './detail-apagar.component.html',
  styleUrls: ['./detail-apagar.component.css']
})
export class DetailApagarComponent implements OnInit {

  public busy: any = false;
  public apagar:CtApagar;
  public categoria: Categoria;
  public subcategoria: SubCategoria;


  constructor(private apagarService: ApagarService,
              private activeRoute:ActivatedRoute,
              private alertService: AlertService,
              private router: Router,
              private route: ActivatedRoute,
              private dialogService: DialogService,
              private categoriaService: CategoriaService,
              private subcategoriaService: SubCategoriaService ) { }

  ngOnInit(): void {
    this.getDetalhesDoContasAPagar();
  }

  OpenDialog(id:number) {
    this.dialogService.confirmDialog({
      tittle: 'Exclusão',
      message:'Deseja excluir registro?',
      confirmText:'Sim',
      cancelText:'Não',
     }).subscribe((yes) => {
      if (yes) this.deleteContasApagar(id);
    });
  }

  deleteContasApagar(id:number):void{
    this.apagar.isDeleting = true;
    this.apagarService.delete(id)
    .pipe(first())
    .subscribe({
        next: () => {
             this.alertService.success("Registro incluído com sucesso!!");
           },
            error: error => {
                 this.alertService.error(error);
                 this.busy = false;
            },
            complete: ()=> {
               this.busy = false;
               this.apagar.isDeleting = false;
               this.router.navigate(['../../'], { relativeTo: this.route });
             }
      });
 }


  Voltar(){
    
    this.router.navigate(['../'], { relativeTo: this.route });
  }



  getDetalhesDoContasAPagar(){
    this.busy = true;
    const id: number = this.activeRoute.snapshot.params['id'];

    this.apagarService.getById(id)
    .subscribe((apagar:CtApagar)=> {
        this.apagar = apagar;
        if (apagar) {
          this.getDetalheDaCategoria(apagar.categoria,apagar.cod_sub_categoria);
         }
        this.busy = false;


      },
     (err)=> {
        this.busy = false;
        this.alertService.error(err);
     }
  );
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
      this.alertService.error(error);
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
      this.alertService.error(error);
     }


   });
 }

}
