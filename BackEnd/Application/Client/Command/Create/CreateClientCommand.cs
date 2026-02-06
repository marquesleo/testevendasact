using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Client.Command.Create;

public record CreateClientCommand(string Name, string Email, string Phone, string CPF) : IRequest<Result<Guid>>;
