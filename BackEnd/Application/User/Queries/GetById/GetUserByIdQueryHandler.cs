using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.User.Queries.GetById;

public class GetUserByIdQueryHandler(IUserRepository userRepository) : IRequestHandler<GetUserByIdQuery, Result<UserResponse>>
{
    public async Task<Result<UserResponse>> Handle(GetUserByIdQuery request, CancellationToken cancellationToken)
    {
        var user = await userRepository.GetByIdAsync(request.Id);
        
        if (user is null)
            return Result.Failure<UserResponse>("User not found");  
        
        return Result.Success<UserResponse>(new UserResponse(user.Id, user.Email));
    }
}