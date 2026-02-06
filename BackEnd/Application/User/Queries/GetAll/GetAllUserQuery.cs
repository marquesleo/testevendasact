using CSharpFunctionalExtensions;
using MediatR;

namespace Application.User.Queries.GetAll;

public record GetAllUserQuery() : IRequest<Result<List<UserResponse>>>;  