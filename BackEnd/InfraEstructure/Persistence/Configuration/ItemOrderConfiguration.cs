using Dominio.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InfraEstructure.Persistence.Configuration;

public class ItemOrderConfiguration : IEntityTypeConfiguration<ItemOrder>
{
    public void Configure(EntityTypeBuilder<ItemOrder> builder)
    {
         builder.HasKey(e => e.Id);

        builder.ToTable("ItemOrders");

        builder.Property(e => e.Price)
            .HasColumnType("decimal(18,2)")
            .IsRequired();

        builder.Property(e => e.Discount)
            .HasColumnType("decimal(5,2)");

        // 🔹 Relacionamento ItemOrder -> Order (N:1)
        builder
            .HasOne(i => i.Order)
            .WithMany(o => o.Items)
            .HasForeignKey(i => i.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        // 🔹 Relacionamento ItemOrder -> Product (N:1)
        builder
            .HasOne(i => i.Product)
            .WithMany(p => p.ItemOrders)
            .HasForeignKey(i => i.ProductId)
            .OnDelete(DeleteBehavior.Restrict);
        
        builder.Ignore(e => e.Total);
    }
}