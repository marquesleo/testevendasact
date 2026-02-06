using CSharpFunctionalExtensions;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Branch.Command.Update;

public class UpdateBranchCommandHandler(IBranchRepository branchRepository,
                                        IValidator<UpdateBranchCommand> validator): IRequestHandler<UpdateBranchCommand, Result>
{
    public async Task<Result> Handle(UpdateBranchCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }

        var branch = await branchRepository.GetByIdAsync(request.Id);
        
        if (branch is null) 
            return Result.Failure("Branch not found");    
        
        branch.Name = request.Name;
        await branchRepository.UpdateAsync(branch); 
        return Result.Success();    
    }
}