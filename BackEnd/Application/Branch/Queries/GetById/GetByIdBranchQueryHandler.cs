using Dominio.Repository;
using MediatR;

namespace Application.Branch.Queries.GetById;

public class GetByIdBranchQueryHandler(IBranchRepository branchRepository): IRequestHandler<GetByIdBranchQuery, BranchResponse>
{
    public async Task<BranchResponse> Handle(GetByIdBranchQuery request, CancellationToken cancellationToken)
    {
        var branch = await branchRepository.GetByIdAsync(request.Id);

        if (branch is null)
            return null;

        return new BranchResponse(branch.Id, branch.Name);
    }
}