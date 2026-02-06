import { CreateItemOrder } from "./CreateItemRequest";

export interface CreateOrder {
  sellNumber: number;        // short no C#
  orderDate: string;         // DateTime → ISO string
  branchId: string;          // Guid
  clientId: string;          // Guid
  status: number;       // enum
  items: CreateItemOrder[];
}

export enum StatusOrder {
  Open = 0,
  Closed = 1,
  Canceled = 2
}

