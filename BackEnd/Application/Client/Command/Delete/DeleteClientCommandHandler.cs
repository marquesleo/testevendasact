using CSharpFunctionalExtensions;
using Dominio.Repository;
using MediatR;

namespace Application.Client.Command.Delete;

public class DeleteClientCommandHandler(IClientRepository clientRepository) : IRequestHandler<DeleteClientCommand,Result>
{
    public async Task<Result> Handle(DeleteClientCommand request, CancellationToken cancellationToken)
    {
        var cliente = await clientRepository.GetByIdAsync(request.Id);
        
        if (cliente is null)
            return Result.Failure("Client Not Found ");
        
        await clientRepository.DeleteAsync(cliente);   
        return Result.Success();    
    }
}