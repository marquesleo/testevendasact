using Dominio.Entities;

namespace Dominio.Repository;

public interface IUserRepository : IBaseRepository<User>
{
    Task<User> GetUserByEmailAsync(string email);
}