using Dominio.Enums;

namespace Application.Order.Command.Create;

public record CreateOrderRequest(short SellNumber, 
                                DateTime OrderDate, 
                                Guid BranchId,
                                Guid ClientId, 
                                short Status,
                                List<CreateItemOrderRequest> Items)
{
    public CreateOrderCommand ToCommand()
    {
        var lstItems = new List<CreateItemOrderCommand>();
        foreach (var item in Items)
        {
            var createItemOrderRequest =
                new CreateItemOrderRequest(item.ProductId, item.Item, item.Quantity, item.Price, item.Discount);

            var itemCommand =  createItemOrderRequest.ToCommand();
            lstItems.Add(itemCommand);
        }

        return new CreateOrderCommand(SellNumber, OrderDate, BranchId, ClientId,Status, lstItems);
    }
}