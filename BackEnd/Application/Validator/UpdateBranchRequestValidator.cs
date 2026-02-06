using Application.Branch.Command.Update;
using Application.Client.Command.Update;
using FluentValidation;

namespace Application.Validator;

public class UpdateBranchRequestValidator : AbstractValidator<UpdateBranchCommand>
{
    public UpdateBranchRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MinimumLength(2)
            .MaximumLength(150);

        RuleFor(x => x.Id)
            .NotEmpty().WithMessage("Id is required.");
    }
    
}