using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.Order.Command.Delete;

public class DeleteOrderCommandHandler(IOrderRepository orderRepository) : IRequestHandler<DeleteOrderCommand,Result>
{
    public async Task<Result> Handle(DeleteOrderCommand request, CancellationToken cancellationToken)
    {
        var order = await orderRepository.GetByIdAsync(request.Id);
        
        
        if (order is null)
            return Result.Failure("Order Not Found ");
        
        await orderRepository.DeleteAsync(order);   
        
        return Result.Success();    
    }
}