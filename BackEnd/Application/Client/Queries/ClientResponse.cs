namespace Application.Client.Queries;

public record ClientResponse(Guid Id, string Name, string Email, string CPF, string Phone);