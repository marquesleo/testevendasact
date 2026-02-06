using Dominio.Repository;
using MediatR;

namespace Application.Product.Queries.GetAll;

public class GetAllProductQueryHandler(IProductRepository productRepository) : IRequestHandler<GetAllProductQuery, List<ProductResponse>>
{
    public async Task<List<ProductResponse>> Handle(GetAllProductQuery request, CancellationToken cancellationToken)
    {
        var lstProduct = await productRepository.GetAllAsync();

        if (lstProduct is null || !lstProduct.Any())
            return null;
        
        return lstProduct.Select(c => new ProductResponse(c.Id,c.Name)).ToList();
    }
}