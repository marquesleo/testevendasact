using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.Order.Queries.GetById;

public class GetOrderByIdQueryHandler(IOrderRepository orderRepository): IRequestHandler<GetOrderByIdQuery, Result<OrderResponse>>
{
    public async Task<Result<OrderResponse>> Handle(GetOrderByIdQuery request, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetByIdAsync(request.Id);

        if (order == null)
            return Result.Failure<OrderResponse>("Order not found");

        return  Result.Success(new OrderResponse(order.Id, 
                                                 order.SellNumber,
                                                 order.OrderDate, 
                                                 order.ClientId,
                                                 order.BranchId, 
                                                 order.Status, 
                                                 order.Items.Sum(i=> i.Total),
                                                 order.Client.Name,
                                                 order.Branch.Name,
                                                 order.Items.Select(i =>
                    new ItemOrderResponse(i.Id, 
                                         i.OrderId,
                                         i.Item,
                                         i.ProductId,
                                         i.Quantity, 
                                         i.Price,
                                         i.Discount,
                                         i.Total,
                                         i.Product.Name))
                .ToList()));
    }
}