using CSharpFunctionalExtensions;
using MediatR;

namespace Application.User.Command.Delete;

public record DeleteUserCommand(Guid Id): IRequest<Result>;