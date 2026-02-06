using CSharpFunctionalExtensions;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Branch.Command.Create;

public class CreateBranchCommandHandler(IBranchRepository branchRepository,
                                       IValidator<CreateBranchCommand> validator): IRequestHandler<CreateBranchCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(CreateBranchCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }
        var branch = new Dominio.Entities.Branch()
        { 
             Name = request.Name
        };
        
        await branchRepository.CreateAsync(branch);
        
        return Result.Success(branch.Id);
    }
}