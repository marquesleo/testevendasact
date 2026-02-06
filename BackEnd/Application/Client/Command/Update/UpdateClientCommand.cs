using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Client.Command.Update;

public record UpdateClientCommand(Guid Id, string Name, string Email, string Phone,string CPF) : IRequest<Result>;