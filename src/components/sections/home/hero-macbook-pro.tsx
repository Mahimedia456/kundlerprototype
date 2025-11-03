import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroMacbookPro = () => {
  return (
    <section className="relative w-full h-[692px] bg-black overflow-hidden text-center font-sf-pro-text">
      <div className="absolute top-0 left-0 right-0 z-10 pt-[52px]">
        <h2 className="font-semibold text-white text-[56px] leading-[1.07143] tracking-[-0.005em] font-sf-pro-display">
          MacBook&nbsp;Pro 14”
        </h2>
        <p className="mt-1 font-normal text-[21px] leading-[1.381] tracking-[0.011em] text-[#f5f5f7] font-sf-pro-display">
          Supercharged by M5.
        </p>
        <div className="mt-[13px] flex justify-center items-center gap-4">
          <Link
            href="#"
            className="bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-full transition-colors font-normal text-[17px] leading-[1.2] tracking-normal py-3 px-6"
          >
            Learn more
          </Link>
          <Link
            href="#"
            className="border border-[#0071e3] text-[#0071e3] hover:bg-[#0071e3]/[0.08] rounded-full transition-colors font-normal text-[17px] leading-[1.2] tracking-normal py-[11px] px-[23px]"
          >
            Buy
          </Link>
        </div>
      </div>
      
      <figure className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[3008px] h-[684px]">
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/hero_macbook_pro_m5__fjgmapbkxo2u_largetall-3.jpg"
          alt="Two MacBook Pro laptops arranged in a V-shape, with dramatic lighting highlighting their metallic finish."
          width={3008}
          height={684}
          className="w-full h-full object-cover"
        />
      </figure>
    </section>
  );
};

export default HeroMacbookPro;