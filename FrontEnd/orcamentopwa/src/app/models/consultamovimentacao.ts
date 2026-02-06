import { Caixa } from "./caixa";

export class ConsultaMovimentacao extends Caixa{
     cod_sub_categoria: number;
     desc_categoria: string;
     desc_subgrupo: string;
     desc_conta: string;
     debito:number;
     credito:number;
     saldo:number;
}