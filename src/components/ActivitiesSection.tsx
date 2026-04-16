import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const activities = [
  {
    title: 'Open Source Contribution',
    items: [
      {
        name: 'React 공식 문서(ko.react.dev) 한국어 번역 기여',
        period: '2025.08',
        description: [
          '공식 문서 학습 중 국문 설명과 예제 코드 내 영문 UI 텍스트 간의 불일치를 해결하여 학습자의 혼선 방지',
          `메시지 전송 예제의 특성을 고려하여, 기존 '제출' 표현을 '전송'으로 수정해 예제 시나리오의 전달력 개선`,
        ],
        link: [
          {
            name: 'docs: Update Korean translation for example UI text in form.md (#1272)',
            url: 'https://github.com/reactjs/ko.react.dev/pull/1272',
          },
        ],
      },
    ],
  },
  {
    title: 'Study',
    items: [
      {
        name: 'UX 심리학 기반 UI/UX 분석 스터디',
        period: '2025.12 ~ 2026.01',
        description: [
          '『30가지 사례로 풀어보는 UX 디자인』 저자와 함께 사용자의 5가지 감정에 기반한 심리학 사례를 학습하고, 실제 서비스의 행동 원리를 분석하여 실무적 인사이트를 도출',
          "'사용자가 왜 이렇게 행동하는가'에 대한 근거를 심리학적 관점에서 학습하여, UX 구현시 논리적인 의사결정을 할 수 있는 기반을 마련",
          '개발자 관점에서 제시된 심리학 이론이 실제 프로덕트 UI에 어떻게 녹아있는지 사례를 찾아 분석한 3회의 아티클 작성',
        ],
        link: [
          { name: '사용자를 안심 시킬 수 있는 약관 동의 UI 사례', url: 'https://dev-sisun.tistory.com/46' },
          { name: '데이터 결산 서비스 그리고 데이터 수집에 대한 고찰', url: 'https://dev-sisun.tistory.com/47' },
          {
            name: '같은 UX 이론, 왜 어떤 경험은 불쾌하고 어떤 경험은 편할까?',
            url: 'https://dev-sisun.tistory.com/50',
          },
        ],
      },
    ],
  },
  {
    title: 'Education',
    items: [
      {
        name: 'SK테크엑스 T아카데미 서버 전문가 과정',
        period: '2016.06 ~ 2016.08',
        description: [
          'Node.js와 MySQL을 활용한 백엔드 아키텍처 설계 및 서버 개발 프로세스 학습',
          'RDBMS의 기본 원리를 이해하고, 서비스 요구사항에 맞는 테이블 설계 및 CRUD 로직 구현',
          '프론트엔드-백엔드-DB로 이어지는 데이터 생태계를 직접 구축하며 시스템 전반의 메커니즘 파악',
          "기획·디자인·개발 협업을 통한 카풀 서비스 '직풀' 개발 및 구글 플레이 스토어 런칭",
          'AWS 환경에서 실제 서비스를 1년간 운영하며 서버 리소스 및 DB 관리 경험',
        ],
        link: [{ name: '직풀 서버 API 소스코드', url: 'https://github.com/hyoni0817/Node.js-AWS-MySQL' }],
      },
    ],
  },
];

const ActivitiesSection = () => {
  return (
    <section
      id="activities"
      className="scroll-mt-32 overflow-hidden rounded-[48px] bg-[#171717] px-6 py-16 text-[#F6F0E6] sm:px-10 lg:px-16"
    >
      <div>
        <div className="mb-10">
          <h2 className="font-(family-name:--font-resolide-serif) text-[clamp(28px,2vw,56px)] font-bold">Activities</h2>
        </div>

        <div className="space-y-5">
          {activities.map((activity) => (
            <article
              key={activity.title}
              className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.04))] p-6 backdrop-blur-sm sm:p-8"
            >
              <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="mt-2 font-(family-name:--font-seoul-namsan) text-[18px] tracking-[0.2em] font-bold text-[#8FABD4] sm:text-[22px]">
                    {activity.title}
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {activity.items.map((item, itemIndex) => (
                  <div
                    key={`${activity.title}-${item.period}-${itemIndex}`}
                    className="rounded-[26px] bg-[#F6F0E6] px-5 py-5 text-[#201D19] sm:px-6"
                  >
                    <div className="grid gap-5 lg:grid-cols-[150px_minmax(0,1fr)]">
                      <div className="flex items-start gap-3 lg:block">
                        <p className="font-(family-name:--font-seoul-namsan) text-[13px] tracking-[0.18em] text-[#7A7267] lg:leading-7">
                          {item.period}
                        </p>
                      </div>

                      <div>
                        <h4 className={`${notoSansKr.className} break-keep text-[18px] font-bold leading-8 text-[#171717]`}>
                          {item.name || activity.title}
                        </h4>

                        <ul className="mt-4 space-y-3">
                          {item.description.map((descriptionItem) => (
                            <li
                              key={descriptionItem}
                              className={`${notoSansKr.className} flex gap-3 break-keep text-base leading-7 text-[#433D35]`}
                            >
                              <span className="mt-[10px] h-2 w-2 shrink-0 rounded-full bg-[#8FABD4]" />
                              <span>{descriptionItem}</span>
                            </li>
                          ))}
                        </ul>

                        {item.link.length > 0 ? (
                          <div className="mt-5 flex flex-wrap gap-3">
                            {item.link.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className={`${notoSansKr.className} inline-flex items-center rounded-full border border-[#171717]/12 bg-white px-4 py-2 text-base text-[#2B2722] transition hover:bg-[#171717] hover:text-[#F6F0E6]`}
                              >
                                {link.name}
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
