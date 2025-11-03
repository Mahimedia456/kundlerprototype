import Image from 'next/image';

const HeroIphoneAir = () => {
  return (
    <section className="bg-secondary text-secondary-foreground text-center overflow-hidden w-full flex flex-col items-center justify-start md:h-[692px]">
      <div className="pt-[53px] px-5 z-10">
        <h2 
          className="font-semibold text-secondary-foreground text-[40px] leading-[1.1] tracking-normal md:text-[56px] md:leading-[1.071] md:-tracking-[.003em]"
          style={{ fontFamily: 'var(--font-sf-pro-display)' }}
        >
          iPhone Air
        </h2>
        <p 
          className="mt-[6px] text-secondary-foreground text-[19px] leading-[1.21] tracking-[.012em] md:text-[21px] md:leading-[1.238] md:tracking-[.011em] max-w-[600px] mx-auto"
        >
          The thinnest iPhone ever. <br /> With the power of pro inside.
        </p>
        <div className="mt-[18px] flex justify-center items-center gap-4">
          <a
            href="#"
            className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-[17px] font-normal leading-[1.2] px-6 py-3 rounded-full transition-colors"
          >
            Learn more
          </a>
          <a
            href="#"
            className="text-[#0071e3] border border-[#0071e3] hover:bg-[#0071e3]/[0.08] text-[17px] font-normal leading-[1.2] px-6 py-3 rounded-full transition-all"
          >
            Buy
          </a>
        </div>
      </div>
      <div className="relative w-full max-w-[1069px] mt-auto pt-10 self-end">
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/hero_iphone_air__0gxyavihpiqu_largetall-2.jpg"
          alt="iPhone Air held by a hand to show its thin profile."
          width={1069}
          height={389}
          priority
          className="w-full h-auto"
        />
      </div>
    </section>
  );
};

export default HeroIphoneAir;