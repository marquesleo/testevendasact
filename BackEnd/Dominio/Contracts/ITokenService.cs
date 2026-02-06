using Dominio.Entities;

namespace Dominio.Contracts;

public interface ITokenService
{
    string Generate(User user);
}