using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Product.Command.Delete;

public record DeleteProductCommand(Guid Id) : IRequest<Result>;