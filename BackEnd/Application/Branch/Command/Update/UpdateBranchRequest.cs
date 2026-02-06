namespace Application.Branch.Command.Update;

public record UpdateBranchRequest(string Name)
{
    public UpdateBranchCommand ToCommand(Guid id)
    {
        return new UpdateBranchCommand(id, Name);   
    }
}