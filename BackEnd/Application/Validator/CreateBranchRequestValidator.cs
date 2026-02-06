using Application.Branch.Command.Create;
using FluentValidation;

namespace Application.Validator;

public class CreateBranchRequestValidator : AbstractValidator<CreateBranchCommand>
{
    public CreateBranchRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MinimumLength(2)
            .MaximumLength(150);
     
    }
}