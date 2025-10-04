export class CreateOrderDto {
  userId: string;
  total: number;
  currencyId: string;
  shippingId?: string;
  status?: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELED';
}
