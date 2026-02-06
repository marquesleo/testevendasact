import { parcela } from "./parcela";

export class CtApagar {
    codigo: number = 0;
    usuario:number =0;
    dt_emissao: Date;
    dt_vencimento: Date;
    dt_baixa?:Date;
    conta: number = 0;
    categoria: number = 0;
    operacao: string = '';
    valor?: number = 0;
    conta_apagar: number=0;
    observacao?:any;
    conta_receber?:number=0;
    sub_categoria?:number=0;
    isDeleting?: boolean= false;
    parcelas?:parcela[]=[];
    cod_sub_categoria?:number;
    condicao_pagamento?:number;
    tp_documento?:number;
    cartao?:number;
    situacao?:string;
    parcela?: number;

 }
