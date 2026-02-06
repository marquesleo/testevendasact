using Application.Client.Command.Create;
using FluentValidation;

namespace Application.Validator;

public class CreateClientRequestValidator : AbstractValidator<CreateClientCommand>
{
    public CreateClientRequestValidator()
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
    }
}