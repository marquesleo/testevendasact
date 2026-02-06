namespace Application.Order.Command.Create;

public record CreateItemOrderRequest(
    Guid ProductId,
    short Item,
    int Quantity,
    decimal Price,
    decimal Discount)
{
    public CreateItemOrderCommand ToCommand()
    {
        return new CreateItemOrderCommand( ProductId, Item, Quantity, Price, Discount);
    }
}
