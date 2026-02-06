namespace Application.Product.Command.Create;

public record CreateProductRequest(string Name)
{
    public CreateProductCommand ToCommand()
    {
        return new CreateProductCommand(Name);  
    }
}