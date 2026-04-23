import Image from 'next/image';

const IntroductionSection = () => {
  return (
    <section id="introduction" className="w-full scroll-mt-32 px-6 py-16 sm:px-10 lg:px-0">
      <h2 className="font-(family-name:--font-resolide-serif) font-bold" style={{ fontSize: 'clamp(28px, 2vw, 56px)' }}>
        Introduction
      </h2>
      <div className="flex flex-col items-center gap-10 pt-10 lg:flex-row lg:gap-20">
        <div>
          <div className="flex flex-col relative">
            <div className="absolute top-[15px] left-[180px]">
              <Image className="max-w-none" src="/icons/Party.svg" alt="" width={56} height={56} />
            </div>
            <div className="absolute top-[15px] left-[-10px]">
              <Image className="max-w-none" src="/icons/Portal-1.svg" alt="" width={25} height={27} />
            </div>
            <div className="absolute top-[270px] left-[50px]">
              <Image className="max-w-none" src="/icons/Portal.svg" alt="" width={30} height={34} />
            </div>
            <div className="absolute top-[230px] left-[260px]">
              <Image className="max-w-none" src="/icons/Spiral 4.svg" alt="" width={40} height={53} />
            </div>
            <div className="absolute top-[165px] left-[0px] rotate-270">
              <Image className="max-w-none" src="/icons/Spiral 4.svg" alt="" width={40} height={53} />
            </div>
            <div className="pl-4 pt-6">
              <Image className="max-w-none" src="/images/profile@2x.png" alt="Introduction" width={278} height={300} />
            </div>
          </div>

          <div className="flex gap-2 pt-10 justify-center">
            <a
              href="https://github.com/hyoni0817"
              className="text-[#171717] px-7 py-2 border border-[#171717] rounded-4xl hover:bg-[#171717] hover:text-white transition-all duration-300"
            >
              GitHub
            </a>
            <a
              href="https://dev-sisun.tistory.com/"
              className="text-[#171717] px-7 py-2 border border-[#171717] rounded-4xl hover:bg-[#171717] hover:text-white transition-all duration-300"
            >
              blog
            </a>
          </div>
        </div>
        <div
          className="min-w-0 shrink break-keep lg:w-[500px] text-(--foreground)"
          style={{ fontFamily: 'var(--font-noto-sans-kr), sans-serif' }}
        >
          <p className="pb-4 text-[18px] font-bold">나무가 아닌 숲을 보며, 비즈니스와 함께 호흡하는 개발자</p>
          <p className="pb-2">
            기술이 비즈니스의 생존 및 성장과 직결되어 있음을 이해할 때 비로소 가장 의미 있는 코드가 탄생한다고 믿습니다.
          </p>
          <p className="pb-2">
            기술적 깊이를 더하는 과정은 언제나 사용자에게 전달될 본질적인 해결책과 제품의 경쟁력을 향해 있습니다.
          </p>
          <p className="pb-2">
            데이터에 근거한 유연한 판단력으로, 어떤 환경에서도 비즈니스의 지속 가능성을 지탱하는 견고한 기술적 기반을
            다져 나가는 데 가치를 둡니다.
          </p>
        </div>
      </div>
    </section>
  );
};

export default IntroductionSection;
