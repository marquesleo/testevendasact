namespace Application.User.Queries;

public record LoginResponse(string AccessToken, int ExpiresIn);