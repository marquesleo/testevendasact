using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Order.Command.Delete;

public record DeleteOrderCommand(Guid Id): IRequest<Result>;