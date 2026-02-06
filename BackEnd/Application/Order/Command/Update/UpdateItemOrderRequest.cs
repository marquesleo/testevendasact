namespace Application.Order.Command.Update;

public record UpdateItemOrderRequest(
    Guid ProductId,
    short Item,
    int Quantity,
    decimal Price,
    decimal Discount)
{

    public UpdateItemOrderCommand ToCommand()
    {
        return new UpdateItemOrderCommand(ProductId, Item, Quantity, Price, Discount);
    }
}