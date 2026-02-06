using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Order.Command.Create;

public record CreateOrderCommand(short SellNumber, 
                                 DateTime OrderDate, 
                                 Guid BranchId,
                                 Guid ClientId, 
                                 short Status,
                                 List<CreateItemOrderCommand> Items): IRequest<Result<Guid>>;



