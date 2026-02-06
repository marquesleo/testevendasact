using CSharpFunctionalExtensions;
using Dominio.Contracts;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.User.Queries.GetAuthentication;

public class GetAuthenticationQueryHandler(IUserRepository userRepository, 
    IPasswordValidator passwordValidator,
    ITokenService tokenService, 
    IValidator<LoginRequest> validator) : IRequestHandler<GetAuthenticationQuery, Result<LoginResponse>>
{
    public async Task<Result<LoginResponse>> Handle(GetAuthenticationQuery request, CancellationToken cancellationToken)
    {
        var loginRequest = new LoginRequest(request.Email, request.Password);
        var result = await validator.ValidateAsync(loginRequest);
        if (!result.IsValid)
            throw new ValidationException(result.Errors);
    
        var user =  await userRepository.GetUserByEmailAsync(request.Email);
        
        
        if (user == null )
            return Result.Failure<LoginResponse>("Invalid credentials");
        
        if (!passwordValidator.Verify(request.Password,user.Password))
            return Result.Failure<LoginResponse>("Invalid credentials");

        var token = tokenService.Generate(user);

        return Result.Success(new LoginResponse(token, 3600));
    }
}