using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.User.Queries.GetAll;

public class GetAllUserQueryHandler(IUserRepository userRepository): IRequestHandler<GetAllUserQuery, Result<List<UserResponse>>>
{
    public async Task<Result<List<UserResponse>>> Handle(GetAllUserQuery request, CancellationToken cancellationToken)
    {
        var users = await userRepository.GetAllAsync();

        if (users == null || !users.Any())
            return Result.Failure<List<UserResponse>>("Users not found");

        return    Result.Success(users.Select(u => new UserResponse(u.Id, u.Email)).ToList());
    }
}