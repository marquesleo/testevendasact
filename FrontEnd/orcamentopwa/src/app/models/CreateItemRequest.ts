export interface CreateItemOrder {
  item: number;
  productId: string;   // Guid
  quantity: number;
  price: number;
  discount: number;
}