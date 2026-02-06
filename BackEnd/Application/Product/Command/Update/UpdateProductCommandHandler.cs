using CSharpFunctionalExtensions;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Product.Command.Update;

public class UpdateProductCommandHandler(IProductRepository productRepository,
                                        IValidator<UpdateProductCommand> validator
                                         ) : IRequestHandler<UpdateProductCommand, Result>
{
    public async Task<Result> Handle(UpdateProductCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }
        var product = await productRepository.GetByIdAsync(request.Id);
        
        if (product is null) 
            return Result.Failure("product not found");    
        
        product.Name = request.Name;
      
        await productRepository.UpdateAsync(product); 
        return Result.Success();    
    }
}