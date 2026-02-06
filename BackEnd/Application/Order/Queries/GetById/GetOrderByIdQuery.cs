using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Order.Queries.GetById;

public record GetOrderByIdQuery(Guid Id): IRequest<Result<OrderResponse>>;