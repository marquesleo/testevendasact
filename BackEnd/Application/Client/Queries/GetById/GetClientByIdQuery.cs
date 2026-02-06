using MediatR;

namespace Application.Client.Queries.GetById;

public record GetClientByIdQuery(Guid Id): IRequest<ClientResponse>;