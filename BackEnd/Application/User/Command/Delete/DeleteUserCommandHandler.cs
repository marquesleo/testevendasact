using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.User.Command.Delete;

public class DeleteUserCommandHandler(IUserRepository userRepository) : IRequestHandler<DeleteUserCommand, Result>
{
    public async Task<Result> Handle(DeleteUserCommand request, CancellationToken cancellationToken)
    {
        var user = await userRepository.GetByIdAsync(request.Id);
        
        if (user == null)
            return Result.Failure("User not found");

        await userRepository.DeleteAsync(user);
        return Result.Success();
    }
}