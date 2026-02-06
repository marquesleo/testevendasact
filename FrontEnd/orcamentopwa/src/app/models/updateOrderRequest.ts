import { UpdateItemOrderRequest } from "./UpdateItemOrderRequest";

export class UpdateOrderRequest {
  constructor(
    public sellNumber: number,
    public orderDate: Date,
    public branchId: string,
    public clientId: string,
    public status: number,
    public items: UpdateItemOrderRequest[]
  ) {}
}