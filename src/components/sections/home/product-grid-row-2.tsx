import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

const ProductGridRow2: FC = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-3 px-3">
      <div className="bg-secondary text-secondary-foreground rounded-[18px] text-center flex flex-col items-center pt-[54px] min-h-[580px] overflow-hidden">
        <div className="flex-grow flex flex-col items-center">
          <h3 className="font-semibold text-[32px] md:text-[40px] leading-[1.1] tracking-[-.005em]">
            AirPods Pro 3
          </h3>
          <p className="text-[17px] md:text-[21px] leading-[1.38] tracking-[.011em] mt-[6px] max-w-[320px] mx-auto">
            The world’s best in-ear Active Noise Cancellation.
          </p>
          <div className="flex justify-center gap-4 mt-3.5">
            <Link
              href="#"
              className="bg-[#0071e3] text-white rounded-full py-[11px] px-[21px] text-[14px] md:text-[17px] leading-[1.17] font-normal tracking-[-0.022em] hover:bg-[#0077ed] transition-colors"
            >
              Learn more
            </Link>
            <Link
              href="#"
              className="border border-[#0071e3] text-[#0071e3] rounded-full py-[10px] px-[20px] text-[14px] md:text-[17px] leading-[1.17] font-normal tracking-[-0.022em] hover:bg-primary-cta/[.08] transition-colors"
            >
              Buy
            </Link>
          </div>
        </div>
        <div className="mt-auto w-full">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_airpodspro_3__f6xmza7bglei_large-7.jpg"
            alt="AirPods Pro 3 with charging case"
            width={960}
            height={392}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="bg-[#e6f2f7] text-secondary-foreground rounded-[18px] text-center flex flex-col items-center pt-[54px] min-h-[580px] overflow-hidden">
        <div className="flex-grow flex flex-col items-center">
          <h3 className="font-semibold text-[32px] md:text-[40px] leading-[1.1] tracking-[-.005em]">
            MacBook Air
          </h3>
          <p className="text-[17px] md:text-[21px] leading-[1.38] tracking-[.011em] mt-[6px] max-w-[280px] mx-auto">
            Sky blue color.
            <br />
            Sky high performance with M4.
          </p>
          <div className="flex justify-center gap-4 mt-3.5">
            <Link
              href="#"
              className="bg-[#0071e3] text-white rounded-full py-[11px] px-[21px] text-[14px] md:text-[17px] leading-[1.17] font-normal tracking-[-0.022em] hover:bg-[#0077ed] transition-colors"
            >
              Learn more
            </Link>
            <Link
              href="#"
              className="border border-[#0071e3] text-[#0071e3] rounded-full py-[10px] px-[20px] text-[14px] md:text-[17px] leading-[1.17] font-normal tracking-[-0.022em] hover:bg-primary-cta/[.08] transition-colors"
            >
              Buy
            </Link>
          </div>
        </div>
        <div className="mt-auto w-full">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_macbook_air__fqowrtnxewqe_large-8.jpg"
            alt="MacBook Air in sky blue color"
            width={960}
            height={392}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default ProductGridRow2;