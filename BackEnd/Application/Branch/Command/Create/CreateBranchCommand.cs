using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Branch.Command.Create;

public record CreateBranchCommand(string Name): IRequest<Result<Guid>>;