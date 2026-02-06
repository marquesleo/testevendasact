using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Branch.Command.Update;

public record UpdateBranchCommand(Guid Id, string Name) : IRequest<Result>;