using Dominio.Contracts;

namespace Dominio.Entities;

public abstract class BaseEntitie : IEntitieBase
{
    public Guid Id { get; set; }
}