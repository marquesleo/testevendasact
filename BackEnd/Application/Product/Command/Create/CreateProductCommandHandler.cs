using CSharpFunctionalExtensions;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Product.Command.Create;

public class CreateProductCommandHandler(IProductRepository productRepository,
                                         IValidator<CreateProductCommand> validator) : IRequestHandler<CreateProductCommand, Result<Guid>>    
{
    public async Task<Result<Guid>> Handle(CreateProductCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }
        var product = new Dominio.Entities.Product()
        { 
            Name = request.Name,
        };
        
        await productRepository.CreateAsync(product);
        return Result.Success(product.Id);
    }
}