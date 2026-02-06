using CSharpFunctionalExtensions;
using Dominio.Entities;
using Dominio.Enums;
using Dominio.Repository;
using MediatR;

namespace Application.Order.Command.Update;

public class UpdateOrderCommandHandler(IOrderRepository orderRepository) : IRequestHandler<UpdateOrderCommand, Result>
{
    public async Task<Result> Handle(UpdateOrderCommand request, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetByIdAsync(request.Id);

        if (order is null)
            return Result.Failure("Order not found");

        // Atualiza dados básicos
        order.Status = (StatusOrder)request.Status;
        order.BranchId = request.BranchId;
        order.ClientId = request.ClientId;
        order.OrderDate = request.OrderDate;
        order.SellNumber = request.SellNumber;

        // Remove itens antigos
        order.Items.Clear();

        short index = 1;

        // Recria os itens respeitando as regras de negócio
        foreach (var item in request.Items)
        {
            var itemResult = ItemOrder.Create(
                item.ProductId,
                index,
                item.Quantity,
                item.Price,
                item.Discount);

            if (itemResult.IsFailure)
                return Result.Failure(itemResult.Error);

            var itemOrder = itemResult.Value;
            itemOrder.Order = order;

            order.Items.Add(itemOrder);
            index++;
        }
      
        order.CalculateTotal();

        await orderRepository.UpdateAsync(order);

        return Result.Success();
       
    }
}