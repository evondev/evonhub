import { IS_PAYMENT_ENABLED } from "@/shared/constants/common.constants";
import { notFound } from "next/navigation";
import { CouponCreatePage } from "@/modules/coupon/pages";

export interface CouponCreatePageRootProps {}

export default function CouponCreatePageRoot(
  _props: CouponCreatePageRootProps,
) {
  if (!IS_PAYMENT_ENABLED) notFound();

  return <CouponCreatePage />;
}
