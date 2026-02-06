using MediatR;

namespace Application.Product.Queries.GetAll;

public record GetAllProductQuery(): IRequest<List<ProductResponse>>;