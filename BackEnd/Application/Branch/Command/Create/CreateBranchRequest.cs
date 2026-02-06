namespace Application.Branch.Command.Create;

public record CreateBranchRequest(string Name)
{
    public CreateBranchCommand ToCommand()
    {
        return new CreateBranchCommand(Name);
    }
}