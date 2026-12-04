import { IS_PAYMENT_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";
import { CouponUpdatePage } from "@/modules/coupon/pages";

export interface CouponUpdatePageRootProps {}

export default function CouponUpdatePageRoot(
  _props: CouponUpdatePageRootProps,
) {
  if (!IS_PAYMENT_ENABLED) notFound();

  return <CouponUpdatePage />;
}
