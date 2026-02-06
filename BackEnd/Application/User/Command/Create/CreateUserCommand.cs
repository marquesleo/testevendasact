using CSharpFunctionalExtensions;
using MediatR;

namespace Application.User.Command.Create;

public record CreateUserCommand(string Email, string Password) : IRequest<Result<Guid>>;