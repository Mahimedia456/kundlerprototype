import Image from "next/image";
import Link from "next/link";

const PromoTradeIn = () => {
  return (
    <article className="bg-secondary rounded-[18px] overflow-hidden flex flex-col h-full text-center">
      <div className="pt-[40px] px-[20px] lg:pt-[60px] lg:px-[40px] flex flex-col items-center">
        <div className="relative w-[111px] h-[31px]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_logo_iphone_tradein__7y3gtai5az66_large-9.png"
            alt="Apple Trade In"
            fill
            className="object-contain"
          />
        </div>

        <p className="font-semibold text-secondary-foreground text-[21px] lg:text-[24px] leading-[1.1667] tracking-[0.009em] max-w-[290px] mx-auto mt-[10px]">
          Get up to $200–$700 in&nbsp;credit when you trade&nbsp;in iPhone&nbsp;13
          or higher.
          <sup className="font-semibold text-[0.6em] top-[-0.5em] relative">
            1
          </sup>
        </p>

        <Link
          href="#"
          className="mt-[13px] text-[14px] lg:text-[17px] font-normal leading-[1.2] tracking-normal bg-[#0071e3] text-white rounded-full py-[8px] px-[16px] lg:py-[11px] lg:px-[21px] inline-block hover:bg-[#0077ED] transition-colors"
        >
          Get your estimate
        </Link>
      </div>

      <div className="mt-auto pt-6 lg:pt-[25px]">
        <div className="relative w-full" style={{ aspectRatio: "968 / 300" }}>
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_iphone_tradein__bugw15ka691e_large-10.jpg"
            alt="A person holds an iPhone with a blue case decorated with stickers over its original packaging, and another person holds an iPhone out."
            fill
            className="object-cover"
            sizes="(max-width: 1023px) 100vw, 50vw"
          />
        </div>
      </div>
    </article>
  );
};

export default PromoTradeIn;