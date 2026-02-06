using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Branch.Command.Delete;

public record DeleteBranchCommand(Guid Id): IRequest<Result>;