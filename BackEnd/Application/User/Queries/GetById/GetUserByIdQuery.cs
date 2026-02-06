using CSharpFunctionalExtensions;
using MediatR;

namespace Application.User.Queries.GetById;

public record GetUserByIdQuery(Guid Id) : IRequest<Result<UserResponse>>;