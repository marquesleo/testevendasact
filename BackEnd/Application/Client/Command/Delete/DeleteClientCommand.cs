using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Client.Command.Delete;

public record DeleteClientCommand(Guid Id) : IRequest<Result>;