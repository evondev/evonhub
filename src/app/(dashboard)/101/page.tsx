import { primaryButtonClassName } from "@/constants";
import { IS_LANDING_ENABLED } from "@/shared/constants/common.constants";
import Link from "next/link";
import { notFound } from "next/navigation";

const page = () => {
  // Trang giới thiệu khóa Coaching 101: ẩn cùng landing
  if (!IS_LANDING_ENABLED) notFound();

  return (
    <div>
      <h1 className=" text-secondary font-display font-bold text-xl inline-block mb-5">
        Khóa học Coaching Online 101 với Evondev
      </h1>
      <div></div>
      <Link
        href="https://fb.com/tuan.trananh.0509"
        className={primaryButtonClassName}
      >
        Liên hệ
      </Link>
    </div>
  );
};

export default page;
