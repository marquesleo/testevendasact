namespace Application.Client.Command.Create;
public record CreateClientRequest(string Name, string Email, string Phone, string CPF)
{
    public CreateClientCommand ToCommand() => new CreateClientCommand(Name, Email, Phone, CPF);
}