using Application.User.Queries;
using FluentValidation;

namespace Application.Validator;

public class CreateLoginRequestValidator : AbstractValidator<LoginRequest>
{
    public CreateLoginRequestValidator()
    {
        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email is required.")
            .EmailAddress().WithMessage("Email is not valid.")
            .MaximumLength(255);

        RuleFor(x => x.Password)
            .NotEmpty().WithMessage("Password is required.")
            .MaximumLength(100);
    }
}