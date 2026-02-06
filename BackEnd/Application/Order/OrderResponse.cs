using Dominio.Enums;

namespace Application.Order;

public record OrderResponse(
    Guid Id,
    short SellNumber,
    DateTime OrderDate,
    Guid ClientId,
    Guid BranchId,
    StatusOrder Status,
    decimal Total, 
    string clientName,
    string branchName,
    List<ItemOrderResponse> ItemOrders); 