export class Caixa {
    codigo: number = 0;
    usuario:number=0;
    dt_lancto: Date;
    conta: number = 0;
    categoria: number = 0;
    operacao: string = '';
    valor: number = 0;
    historico:string='';
    conta_apagar: number=0;
    conta_receber:number=0;
    sub_categoria:number=0;
    isDeleting: boolean= false;
}