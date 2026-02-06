namespace Application.User.Queries;

public record LoginRequest(
    string Email,
    string Password
);