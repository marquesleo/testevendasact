using Dominio.Enums;

namespace Application.Order.Command.Update;

public record UpdateOrderRequest(
    short SellNumber,
    DateTime OrderDate,
    Guid BranchId,
    Guid ClientId,
    short Status,
    List<UpdateItemOrderRequest> Items)
{
    public UpdateOrderCommand ToCommand(Guid id)
    {
        var lstItems = new List<UpdateItemOrderCommand>();
        foreach (var item in Items)
        {
            var createItemOrderRequest =
                new UpdateItemOrderRequest(item.ProductId, item.Item,  item.Quantity, item.Price, item.Discount);

            var itemCommand = createItemOrderRequest.ToCommand();
            lstItems.Add(itemCommand);
        }

        return new  UpdateOrderCommand(id,SellNumber, OrderDate, BranchId, ClientId, Status, lstItems);
    }
}