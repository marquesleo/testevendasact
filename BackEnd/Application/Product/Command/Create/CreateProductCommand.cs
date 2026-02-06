using CSharpFunctionalExtensions;
using MediatR;

namespace Application.Product.Command.Create;

public record CreateProductCommand(string Name): IRequest<Result<Guid>>;