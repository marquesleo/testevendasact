using Dominio.Contracts;

namespace Application.Security;

public class PasswordValidator : IPasswordValidator
{
    public bool Verify(string password, string hash)
        => BCrypt.Net.BCrypt.Verify(password, hash);

    public string ConvertToHash(string password)
    {
        return BCrypt.Net.BCrypt.HashPassword(password);
    }
}