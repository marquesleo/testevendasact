using CSharpFunctionalExtensions;
using Dominio.Repository;
using FluentValidation;
using MediatR;

namespace Application.Client.Command.Update;

public class UpdateClientCommandHandler(
    IClientRepository clientRepository, 
    IValidator<UpdateClientCommand> validator) : IRequestHandler<UpdateClientCommand, Result>
{
    public async Task<Result> Handle(UpdateClientCommand request, CancellationToken cancellationToken)
    {
        var result = await validator.ValidateAsync(request);
        if (!result.IsValid)
        {
            throw new ValidationException(result.Errors);
        }

        var client = await clientRepository.GetByIdAsync(request.Id);
        
        if (client is null) 
            return Result.Failure("Client not found");    
        
        client.Name = request.Name;
        client.CPF = request.CPF;
        client.Phone = request.Phone;
        client.Email = request.Email;
        
        await clientRepository.UpdateAsync(client); 
        return Result.Success();    
    }
}