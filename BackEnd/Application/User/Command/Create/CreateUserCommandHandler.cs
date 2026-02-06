using CSharpFunctionalExtensions;
using Dominio.Contracts;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.User.Command.Create;

public class CreateUserCommandHandler(IUserRepository userRepository, 
                                      IPasswordValidator passwordValidator,
                                      IValidator<CreateUserCommand> validator) : IRequestHandler<CreateUserCommand,  Result<Guid>>
{
    public async Task<Result<Guid>> Handle(CreateUserCommand request, CancellationToken cancellationToken)
    {
       var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }
        var user = new Dominio.Entities.User()
        { 
           Email  = request.Email,
           Password = passwordValidator.ConvertToHash(request.Password),
        };
        
        await userRepository.CreateAsync(user);
        return Result.Success(user.Id);
    }
}