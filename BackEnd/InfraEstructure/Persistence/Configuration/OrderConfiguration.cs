using Dominio.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InfraEstructure.Persistence.Configuration;

public class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> builder)
    {
        builder.HasKey(e => e.Id);
        
        builder.Property(e => e.Total)
            .HasColumnType("decimal(18,2)");

        //Relation Order -> Client (N:1)
        builder.HasOne(e => e.Client)
            .WithMany(c => c.Orders)
            .HasForeignKey(e => e.ClientId)
            .OnDelete(DeleteBehavior.Restrict);

        // Relacionamento Order -> Branch (N:1)
        builder.HasOne(e => e.Branch)
            .WithMany(c => c.Orders)
            .HasForeignKey(e => e.BranchId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.ToTable("Orders");
    }
}