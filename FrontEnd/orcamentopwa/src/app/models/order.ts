import { ItemOrder } from "./itemOrder";

export class Order {
    id:string;
    sellNumber:number;
    orderDate:Date;
    clientId:string;
    branchId:string;
    status:number;
    total:number;
    clientName:string;
    branchName:string;
    isDeleting:boolean;
    itemOrders: ItemOrder[];

}
