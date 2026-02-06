using Application.Product.Command.Update;
using FluentValidation;

namespace Application.Validator;

public class UpdateProductRequestValidator  : AbstractValidator<UpdateProductCommand>
{
    public UpdateProductRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MinimumLength(2)
            .MaximumLength(200);
       
        RuleFor(x => x.Id)
            .NotEmpty().WithMessage("Id is required.");
    }
    
}