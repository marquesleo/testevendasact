using CSharpFunctionalExtensions;
using MediatR;

namespace Application.User.Command.Update;

public record UpdateUserCommand(Guid Id, string Email, string Password): IRequest<Result>;
