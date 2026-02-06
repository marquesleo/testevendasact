using Application.Product.Command.Create;
using FluentValidation;

namespace Application.Validator;

public class CreateProductRequestValidator : AbstractValidator<CreateProductCommand>
{
    public CreateProductRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MinimumLength(2)
            .MaximumLength(200);

    }
    
}