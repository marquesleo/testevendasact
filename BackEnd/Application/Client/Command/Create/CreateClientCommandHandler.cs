using CSharpFunctionalExtensions;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Client.Command.Create;

public class CreateClientCommandHandler(IClientRepository clientRepository,
                                        IValidator<CreateClientCommand> validator):IRequestHandler<CreateClientCommand, Result<Guid>>
{
    
    public async Task<Result<Guid>> Handle(CreateClientCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }
        var client = new Dominio.Entities.Client()
        { 
            Name = request.Name,
            Email = request.Email,
            Phone = request.Phone,
            CPF = request.CPF,
        };
        
        await clientRepository.CreateAsync(client);
        
        return Result.Success(client.Id);
    }
}