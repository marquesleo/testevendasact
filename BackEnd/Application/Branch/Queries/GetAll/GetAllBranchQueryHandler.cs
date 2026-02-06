using Dominio.Repository;
using MediatR;

namespace Application.Branch.Queries.GetAll;

public class GetAllBranchQueryHandler(IBranchRepository branchRepository) : IRequestHandler<GetAllBrachQuery, List<BranchResponse>>
{
    public async Task<List<BranchResponse>> Handle(GetAllBrachQuery request, CancellationToken cancellationToken)
    {
        var lstBranch = await branchRepository.GetAllAsync();

        if (lstBranch is null || !lstBranch.Any())
            return null;
        
        return lstBranch.Select(c => new BranchResponse(c.Id,c.Name)).ToList();
    }
}