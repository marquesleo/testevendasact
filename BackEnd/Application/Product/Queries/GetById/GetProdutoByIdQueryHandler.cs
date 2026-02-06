using Dominio.Repository;
using MediatR;

namespace Application.Product.Queries.GetById;

public class GetProdutoByIdQueryHandler(IProductRepository productRepository): IRequestHandler<GetProductByIdQuery, ProductResponse>
{
    public async Task<ProductResponse> Handle(GetProductByIdQuery request, CancellationToken cancellationToken)
    {
        var product = await productRepository.GetByIdAsync(request.Id);

        if (product is null)
            return null;

        return new (product.Id, product.Name);
    }
}