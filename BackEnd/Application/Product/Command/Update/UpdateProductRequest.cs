namespace Application.Product.Command.Update;

public record UpdateProductRequest(string Name)
{
    public UpdateProductCommand ToCommand(Guid id) => new UpdateProductCommand(id, Name);
}