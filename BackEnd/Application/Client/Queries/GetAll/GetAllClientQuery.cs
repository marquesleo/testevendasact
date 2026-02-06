using MediatR;

namespace Application.Client.Queries.GetAll;

public record GetAllClientQuery(): IRequest<List<ClientResponse>>;