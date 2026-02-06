using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.Branch.Command.Delete;

public class DeleteBranchCommandHandler(IBranchRepository branchRepository): IRequestHandler<DeleteBranchCommand, Result>
{
    public async Task<Result> Handle(DeleteBranchCommand request, CancellationToken cancellationToken)
    {
        var branch = await branchRepository.GetByIdAsync(request.Id);
        
        if (branch is null)
            return Result.Failure("Branch Not Found ");
        
        await branchRepository.DeleteAsync(branch);   
        return Result.Success();    
    }
}