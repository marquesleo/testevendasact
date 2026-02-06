using Dominio.Repository;
using MediatR;

namespace Application.Client.Queries.GetAll;

public class GetAllClientQueryHandler(IClientRepository clientRepository) : IRequestHandler<GetAllClientQuery, List<ClientResponse>>
{
    public async Task<List<ClientResponse>> Handle(GetAllClientQuery request, CancellationToken cancellationToken)
    {
        var lstClient = await clientRepository.GetAllAsync();

        if (lstClient is null || !lstClient.Any())
            return null;
        
        return lstClient.Select(c => new ClientResponse(c.Id,c.Name,c.Email,c.CPF,c.Phone)).ToList();

    }
}