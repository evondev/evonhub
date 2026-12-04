import { IS_PAYMENT_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";
import { CouponHomePage } from "@/modules/coupon/pages";

export interface CouponsPageRootProps {}

export default function CouponsPageRoot(_props: CouponsPageRootProps) {
  if (!IS_PAYMENT_ENABLED) notFound();

  return <CouponHomePage />;
}
