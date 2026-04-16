const email = 'hyoni0817@naver.com';

const ContactSection = () => {
  return (
    <section id="contact" className="scroll-mt-32 px-6 py-16 sm:px-10 sm:pb-24 lg:px-0">
      <div className="rounded-[48px] bg-[#E6EEF8] px-6 py-14 sm:px-10 lg:px-16">
        {/* <p className="mb-3 font-(family-name:--font-seoul-namsan) text-sm uppercase tracking-[0.35em] text-[#5A7CAA]">
          Let&apos;s Connect
        </p> */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-(family-name:--font-resolide-serif) text-[clamp(28px,2vw,56px)] font-bold text-[#171717]">
              Contact
            </h2>
            <p className="mt-5 break-keep font-(family-name:--font-seoul-namsan) text-[17px] leading-8 text-[#3F4955]">
              함께 성장하며 기술적 시너지를 낼 수 있는 팀을 기다립니다.
              <br />
              언제든 편하게 연락해 주세요.
            </p>
          </div>
        </div>

        <a
          href={`mailto:${email}`}
          className="mt-10 block rounded-[32px] border border-black/10 bg-white/70 px-6 py-8 transition-colors duration-300 hover:bg-white sm:px-8 sm:py-10"
        >
          <p className="font-(family-name:--font-seoul-namsan) text-base uppercase tracking-[0.25em] text-[#5A7CAA]">
            Email
          </p>
          <p className="mt-4 break-all font-(family-name:--font-seoul-namsan) text-[18px] font-bold leading-8 text-[#171717] sm:text-[22px]">
            {email}
          </p>
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
