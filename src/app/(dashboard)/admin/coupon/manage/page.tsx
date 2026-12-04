import { IS_PAYMENT_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";
import { CouponManagePage } from "@/modules/coupon/pages";

export interface CouponManagePageRootProps {}

export default function CouponManagePageRoot(
  _props: CouponManagePageRootProps,
) {
  if (!IS_PAYMENT_ENABLED) notFound();

  return <CouponManagePage />;
}
