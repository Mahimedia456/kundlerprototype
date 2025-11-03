import Image from "next/image";
import { ChevronRight } from "lucide-react";

const PromoAppleCard = () => {
  return (
    <section className="bg-[#fafaf8] overflow-hidden w-full">
      <div className="mx-auto text-center pt-[55px] text-[#1d1d1f]">
        <div className="flex flex-col items-center">
          <h3 className="flex items-center justify-center text-[24px] font-semibold leading-[1.16667] tracking-[0.009em] gap-1">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/logo__dcojfwkzna2q_large-11.png"
              alt="Apple logo"
              width={25}
              height={29}
              className="w-[25px] h-[29px]"
            />
            <span>Card</span>
          </h3>
          <p className="mt-[8px] text-[24px] font-semibold leading-[1.16667] tracking-[0.009em] max-w-[290px] mx-auto">
            Get up to 3% Daily&nbsp;Cash back with every purchase.
          </p>
          <div className="flex justify-center items-center gap-4 mt-[13px]">
            <a
              href="#"
              aria-label="Learn more about Apple Card"
              className="text-[17px] font-normal leading-[1.235] tracking-[-0.022em] bg-[#0071e3] text-white rounded-full px-[21px] py-[11px] hover:bg-[#0077ed] transition-colors"
            >
              Learn more
            </a>
            <a
              href="#"
              aria-label="Apply for Apple Card"
              className="text-[17px] font-normal leading-[1.235] tracking-[-0.022em] text-[#0071e3] border border-[#0071e3] rounded-full px-[20px] py-[10px] hover:bg-[rgba(0,113,227,0.08)] transition-colors"
            >
              Apply now
            </a>
          </div>
        </div>

        <div className="mt-[25px] mx-auto mb-[-3px] relative z-[1]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_apple_card__5cm7draujpey_large-12.jpg"
            alt="The titanium Apple Card presented at an angle on a light surface."
            width={583}
            height={332}
            className="mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default PromoAppleCard;