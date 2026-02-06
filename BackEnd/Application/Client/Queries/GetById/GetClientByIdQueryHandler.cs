using Dominio.Repository;
using MediatR;

namespace Application.Client.Queries.GetById;

public class GetClientByIdQueryHandler(IClientRepository clientRepository) : IRequestHandler<GetClientByIdQuery, ClientResponse>
{
    public async Task<ClientResponse> Handle(GetClientByIdQuery request, CancellationToken cancellationToken)
    {
        var client = await clientRepository.GetByIdAsync(request.Id);

        if (client is null)
            return null;

        return new ClientResponse(client.Id, client.Name, client.Email, client.CPF, client.Phone);
    }
}