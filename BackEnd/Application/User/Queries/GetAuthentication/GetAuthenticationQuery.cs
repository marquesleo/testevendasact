using CSharpFunctionalExtensions;
using MediatR;

namespace Application.User.Queries.GetAuthentication;

public record GetAuthenticationQuery(string Email, string Password) : IRequest<Result<LoginResponse>>;