namespace Application.Order.Command.Create;

public record CreateItemOrderCommand(
    Guid ProductId,
    short Item,
    int Quantity,
    decimal Price,
    decimal Discount);
