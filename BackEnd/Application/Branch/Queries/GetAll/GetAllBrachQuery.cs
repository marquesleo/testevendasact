using MediatR;

namespace Application.Branch.Queries.GetAll;

public record GetAllBrachQuery() : IRequest<List<BranchResponse>>;