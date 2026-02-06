using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Product.Command.Update;

public record UpdateProductCommand(Guid Id, string Name) : IRequest<Result>;