const skillGroups = [
  {
    title: 'Core',
    items: ['Next.js', 'React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
    descriptions: [
      'Next.js의 App 및 Pages Router 환경을 모두 경험하며 서비스 요구사항에 적합한 아키텍처 설계 가능',
      '비즈니스 로직과 UI 로직을 분리하여 코드 가독성과 유지보수성 향상',
      'browser-image-compression 기반의 이미지 최적화 Hook을 설계하여 코드 재사용성 향상',
      'Optional Chaining 등 ES6+ 문법을 적극 활용하여 데이터 접근 시 발생할 수 있는 런타임 예외 상황 최소화',
      '명확한 타입 정의를 통해 런타임 오류를 사전에 예방하고, 예측 가능한 코드를 작성하여 개발 생산성 개선',
      '시맨틱 마크업을 통한 웹 접근성 준수 및 반응형 UI 구현 가능',
    ],
  },
  {
    title: 'Styling',
    items: ['Tailwind CSS', 'Styled-Components', 'StyleX', 'Ant Design', 'Storybook'],
    descriptions: [
      '디자이너와의 협업을 통해 디자인 토큰(Color, Typography) 및 UI 명세를 정립하고, 이를 기반으로 일관성 있는 디자인 시스템 구축 경험',
      'Storybook 배포 환경 구축 및 UI 현황 상시 공유를 통해 의사결정 속도를 높이고 협업 효율 개선',
      'Ant Design을 프로젝트 요구사항에 맞춰 커스터마이징하여 UI 구현 속도를 높이고 디자인 일관성 유지',
    ],
  },
  {
    title: 'State & Data',
    items: ['Redux', 'Redux Toolkit', 'Redux-Saga', 'React Query', 'REST API'],
    descriptions: [
      'Redux 및 Redux Toolkit을 활용한 전역 상태 관리 환경 구축과 비동기 흐름(Saga) 제어',
      'Query Factory 패턴 기반의 쿼리 키 구조화를 통해 데이터 무효화(Invalidation)를 체계적으로 관리하고 캐시 일관성 유지',
      '백엔드와 데이터 구조 및 에러 핸들링을 사전에 확립하여 소통 비용을 줄이고, 동시 개발 프로세스를 통해 전체 구현 기간을 단축',
    ],
  },
  {
    title: 'Editor & Chart',
    items: ['TinyMCE', 'ApexCharts', 'Chart.js'],
    descriptions: [
      'TinyMCE 전용 커스텀 플러그인을 개발하여 기업 정보 및 실시간 주식 차트 시각화·삽입 기능 구현',
      'TinyMCE 에디터 설정 로직을 컴포넌트와 분리하여 모듈화하고, 다양한 에디터 요구사항에 유연하게 대응할 수 있는 구조 설계',
      'ApexCharts의 기본 기능을 확장한 커스텀 그래프를 개발하여 서비스 특화 차트 환경 제공',
    ],
  },
  {
    title: 'Server & DB',
    items: ['AWS EC2', 'AWS RDS', 'MySQL', 'Express', 'Supabase'],
    descriptions: [
      'EC2(Ubuntu) 인스턴스 생성 및 PM2를 활용한 무중단 서버 배포와 S3 기반 이미지 업로드 시스템 구축',
      'Express.js 기반의 RESTful API 설계 및 AWS RDS(MySQL) 연동을 통한 서비스 데이터 아키텍처 구축',
      'Supabase RPC를 활용해 복잡한 기간별 필터링과 데이터 카운팅을 단일 호출로 통합하여 API 통신 효율 개선',
    ],
  },
  {
    title: 'Strategy & Architecture',
    items: ['SEO', 'FSD (Feature Sliced Design)', 'JWT'],
    descriptions: [
      'FSD(Feature-Sliced Design) 아키텍처를 도입하여 기능 단위 모듈화 및 프로젝트 유지보수성 향상',
      '콘텐츠 갱신 주기에 맞춘 사이트맵·RSS 자동 생성 워크플로우를 구축하여, 신규 콘텐츠의 검색 노출 지연을 최소화하고 유입 경쟁력 강화',
      '토큰 기반 사용자 권한 관리 및 인가 로직을 처리하여 서비스 내 데이터 접근 제어 및 안정성 강화',
    ],
  },
  {
    title: 'Dev & Management',
    items: ['Cursor', 'Git', 'Git Flow', 'Jira', 'Confluence', 'Slack', 'Notion', 'Figma'],
    descriptions: [
      'Cursor AI를 단순 코드 생성 도구를 넘어 디버깅 파트너, 코드 리뷰어, 아키텍처 토론 상대로 활용하여 개발 프로세스 전반의 품질 향상',
      'Jira 칸반보드를 활용한 작업 우선순위 관리 및 팀원간 상호 검증 QA 프로세스를 운영하여 팀 내 코드 품질 상향 평준화',
      '프로젝트 단위의 유연한 Git Flow 전략과 단계별 검증 절차를 도입하여 서비스 안정성을 강화하고 신뢰할 수 있는 릴리즈 환경 구축',
      'Slack 연동(PR, 배포, 디자인 변경 알림) 및 Figma 협업을 통한 커뮤니케이션 비용 최소화 경험',
      'Confluence/Notion을 활용한 기술 명세 문서화',
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-mt-32 px-6 py-16 sm:px-10 lg:px-0">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            className="font-(family-name:--font-resolide-serif) font-bold"
            style={{ fontSize: 'clamp(28px, 2vw, 56px)' }}
          >
            Skills
          </h2>
        </div>
      </div>

      <div className="mt-12 space-y-12">
        {skillGroups.map((group) => (
          <article key={group.title}>
            <div className="mb-4 w-full">
              <div className="flex items-center gap-4">
                <h3 className="font-(family-name:--font-seoul-namsan) text-[16px] font-bold uppercase tracking-[0.18em] text-black/40">
                  {group.title}
                </h3>
                <span className="w-full h-px flex-1 bg-black/15" />
              </div>
            </div>
            {/* <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-10"> */}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#171717]/70 px-3 py-1 font-(family-name:--font-seoul-namsan) text-[14px] text-[#171717]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ul className="mt-3 space-y-0.5 break-keep pl-6 font-(family-name:--font-noto-sans-kr) text-[18px] leading-8 text-[#2D2A26] list-disc">
                {group.descriptions.map((description) => (
                  <li key={description}>{description}</li>
                ))}
              </ul>
            </div>
            {/* </div> */}
          </article>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
