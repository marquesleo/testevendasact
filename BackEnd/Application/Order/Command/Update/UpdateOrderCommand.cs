using CSharpFunctionalExtensions;
using Dominio.Enums;
using MediatR;

namespace Application.Order.Command.Update;

public record UpdateOrderCommand(Guid Id,
    short SellNumber, 
    DateTime OrderDate, 
    Guid BranchId,
    Guid ClientId, 
    short Status,
    List<UpdateItemOrderCommand> Items) : IRequest<Result>;