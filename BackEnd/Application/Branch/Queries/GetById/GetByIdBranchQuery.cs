using MediatR;

namespace Application.Branch.Queries.GetById;

public record GetByIdBranchQuery(Guid Id) : IRequest<BranchResponse>;
