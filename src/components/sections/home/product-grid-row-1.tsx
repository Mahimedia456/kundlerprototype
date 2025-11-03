import Image from "next/image";

const ProductGridRow1 = () => {
  return (
    <section className="px-3 pb-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Apple Watch Card */}
        <div className="bg-[#f5f5f7] rounded-[18px] text-center overflow-hidden flex flex-col pt-[55px]">
          <div className="flex flex-col items-center px-10">
            <h3 className="text-center">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_logo_apple_watch_series_11__d9br21pxygya_lar-4.png"
                alt="Apple Watch Series 11"
                width={236}
                height={42}
                className="mx-auto"
              />
            </h3>
            <p className="text-[21px] font-normal leading-[1.38] tracking-[0.011em] text-[#1d1d1f] mt-1.5">
              The ultimate way to watch your health.
            </p>
            <div className="flex items-center justify-center gap-[13px] mt-[17px]">
              <a
                href="#"
                className="text-[17px] font-normal leading-[1.2] tracking-normal bg-[#0071e3] text-white rounded-full px-6 py-3 hover:bg-[#0077ed] transition-colors"
                role="button"
              >
                Learn more
              </a>
              <a
                href="#"
                className="text-[17px] font-normal leading-[1.2] tracking-normal text-[#0071e3] border border-[#0071e3] rounded-full px-6 py-3 hover:bg-[#0071e3]/[0.08] transition-colors"
                role="button"
              >
                Buy
              </a>
            </div>
          </div>
          <div className="mt-auto pt-5">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_apple_watch_series_11__b63hxviqvonm_large-5.jpg"
              alt="Rose gold Apple Watch with a white band displaying fitness rings"
              width={548}
              height={251}
              className="mx-auto"
            />
          </div>
        </div>

        {/* iPad Pro Card */}
        <div className="bg-black rounded-[18px] text-center overflow-hidden flex flex-col pt-[55px]">
          <div className="flex flex-col items-center px-10">
            <h3 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.003em] text-white">
              iPad Pro
            </h3>
            <p className="text-[21px] font-normal leading-[1.38] tracking-[0.011em] text-[#f5f5f7] mt-1.5 max-w-[320px] mx-auto">
              Advanced AI performance and{'\u00A0'}game-changing capabilities.
            </p>
            <div className="flex items-center justify-center gap-[13px] mt-[17px]">
              <a
                href="#"
                className="text-[17px] font-normal leading-[1.2] tracking-normal bg-[#0071e3] text-white rounded-full px-6 py-3 hover:bg-[#0077ed] transition-colors"
                role="button"
              >
                Learn more
              </a>
              <a
                href="#"
                className="text-[17px] font-normal leading-[1.2] tracking-normal text-[#0071e3] border border-[#0071e3] rounded-full px-6 py-3 hover:bg-[#0071e3]/[0.08] transition-colors"
                role="button"
              >
                Buy
              </a>
            </div>
          </div>
          <div className="mt-auto pt-10">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/promo_ipad_pro__c529dk533k4m_large-6.jpg"
              alt="iPad Pro with rainbow light trail effect on screen"
              width={548}
              height={299}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductGridRow1;