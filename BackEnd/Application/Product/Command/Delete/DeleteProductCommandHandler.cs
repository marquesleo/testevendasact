using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.Product.Command.Delete;

public class DeleteProductCommandHandler(IProductRepository productRepository) : IRequestHandler<DeleteProductCommand, Result>
{
    public async Task<Result> Handle(DeleteProductCommand request, CancellationToken cancellationToken)
    {
        var product = await productRepository.GetByIdAsync(request.Id);
        
        if (product is null)
            return Result.Failure("Product Not Found ");
        
        await productRepository.DeleteAsync(product);   
        return Result.Success();    
    }
}