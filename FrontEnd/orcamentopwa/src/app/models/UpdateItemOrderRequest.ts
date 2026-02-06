export interface UpdateItemOrderRequest {
  productId: string;   // Guid → string
  item: number;        // short → number
  quantity: number;
  price: number;
  discount: number;
}