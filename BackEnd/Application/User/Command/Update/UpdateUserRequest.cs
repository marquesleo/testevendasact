namespace Application.User.Command.Update;

public record UpdateUserRequest( string Email, string Password)
{
    public UpdateUserCommand ToCommand(Guid id) => new UpdateUserCommand(id, Email, Password); 
}