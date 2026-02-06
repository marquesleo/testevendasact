namespace Application.Order;

public record ItemOrderResponse(
    Guid  Id,
    Guid OrderId, 
    short Item, 
    Guid ProductId,
    int Quantity, 
    decimal Price, 
    decimal Discount,
    decimal Total,
    string productName);