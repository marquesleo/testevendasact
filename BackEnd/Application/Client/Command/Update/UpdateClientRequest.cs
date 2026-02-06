namespace Application.Client.Command.Update;

public record UpdateClientRequest(string Name, string Email, string Phone, string CPF)
{
    public UpdateClientCommand ToCommand(Guid id) => new UpdateClientCommand(id, this.Name, this.Email, this.Phone, this.CPF);
}