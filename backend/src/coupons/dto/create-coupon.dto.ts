export class CreateCouponDto {
  code: string;
  discount: number;
  expiresAt: Date;
  used?: boolean;
}
