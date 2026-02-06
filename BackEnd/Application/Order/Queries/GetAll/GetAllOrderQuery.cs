using MediatR;

namespace Application.Order.Queries.GetAll;

public record GetAllOrderQuery() : IRequest<List<OrderResponse>>;