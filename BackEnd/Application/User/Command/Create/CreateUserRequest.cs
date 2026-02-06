namespace Application.User.Command.Create;

public record CreateUserRequest(string Email, string Password)
{
    public CreateUserCommand ToCommand() => new CreateUserCommand(Email, Password);
}
