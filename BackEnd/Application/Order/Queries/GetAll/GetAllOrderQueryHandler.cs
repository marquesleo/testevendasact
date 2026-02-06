using Dominio.Repository;
using MediatR;

namespace Application.Order.Queries.GetAll;

public class GetAllOrderQueryHandler(IOrderRepository orderRepository) : IRequestHandler<GetAllOrderQuery, List<OrderResponse>>
{
    public async Task<List<OrderResponse>> Handle(GetAllOrderQuery request, CancellationToken cancellationToken)
    {
        var lstOrders = await orderRepository.GetAllAsync();

        if (lstOrders == null)
            return null;
        
        return lstOrders.Select(c => new OrderResponse(c.Id, 
            c.SellNumber, c.OrderDate, c.ClientId, c.BranchId,
            c.Status, c.Items.Sum(i=> i.Total),c.Client.Name,c.Branch.Name,
            c.Items.Select(i =>
                    new ItemOrderResponse(i.Id, 
                                         i.OrderId, 
                                         i.Item, 
                                         i.ProductId,
                                         i.Quantity, 
                                         i.Price, 
                                         i.Discount,
                                         i.Total,
                                         i.Product.Name))
                .ToList())).ToList();
    }
}