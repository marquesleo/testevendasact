namespace Application.Order.Command.Update;

public record UpdateItemOrderCommand(Guid ProductId,
                                     short Item,
                                     int Quantity,
                                     decimal Price,
                                     decimal Discount);