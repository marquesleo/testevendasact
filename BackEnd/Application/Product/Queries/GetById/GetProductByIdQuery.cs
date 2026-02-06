using MediatR;

namespace Application.Product.Queries.GetById;

public record GetProductByIdQuery(Guid Id):  IRequest<ProductResponse>;