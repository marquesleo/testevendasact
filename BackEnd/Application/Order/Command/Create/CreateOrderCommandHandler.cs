using System.Reflection.Metadata.Ecma335;
using CSharpFunctionalExtensions;
using Dominio.Entities;
using Dominio.Enums;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Order.Command.Create;

public class CreateOrderCommandHandler(IOrderRepository  orderRepository) : IRequestHandler<CreateOrderCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(CreateOrderCommand request, CancellationToken cancellationToken)
    {
        var items = new List<ItemOrder>();
        short index = 1;

        foreach (var item in request.Items)
        {
            var result = ItemOrder.Create(
                item.ProductId,
                index,
                item.Quantity,
                item.Price,
                item.Discount);

            if (result.IsFailure)
                return Result.Failure<Guid>(result.Error);

            items.Add(result.Value);
            index++;
        }

        var order = new Dominio.Entities.Order()
        {
            BranchId = request.BranchId,
            ClientId = request.ClientId,
            OrderDate = request.OrderDate,
            SellNumber = request.SellNumber,
            Status = (StatusOrder)request.Status,
            Items = items
        };

        foreach (var item in items)
            item.Order = order;

        order.CalculateTotal();

        await orderRepository.CreateAsync(order);

        return Result.Success(order.Id);
    }
}