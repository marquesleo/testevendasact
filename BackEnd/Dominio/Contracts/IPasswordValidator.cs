namespace Dominio.Contracts;

public interface IPasswordValidator
{
    bool Verify(string password, string passwordHash);
    string ConvertToHash(string password);
}