using CSharpFunctionalExtensions;
using Dominio.Contracts;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.User.Command.Update;

public class UpdateUserCommandHandler(IUserRepository userRepository, 
                                      IPasswordValidator passwordValidator, 
                                      IValidator<UpdateUserCommand> validator) : IRequestHandler<UpdateUserCommand, Result>
{
    public async Task<Result> Handle(UpdateUserCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }
        var user = await userRepository.GetByIdAsync(request.Id);
        user.Email = request.Email;
        user.Password = passwordValidator.ConvertToHash(request.Password);

        await userRepository.UpdateAsync(user);
        return Result.Success();
    }
}