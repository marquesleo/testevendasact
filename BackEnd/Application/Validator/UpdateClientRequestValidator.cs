using Application.Client.Command.Update;
using FluentValidation;

namespace Application.Validator;

public class UpdateClientRequestValidator : AbstractValidator<UpdateClientCommand>
{
    public UpdateClientRequestValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MinimumLength(2)
            .MaximumLength(250);

        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("E-mail ir required.")
            .MinimumLength(2);

        RuleFor(x => x.Phone)
            .NotEmpty().WithMessage("Phone is required.");
        
        RuleFor(x => x.CPF)
            .NotEmpty().WithMessage("Cpf is required.");
        
        RuleFor(x => x.Id)
            .NotEmpty().WithMessage("Id is required.");
    }
}