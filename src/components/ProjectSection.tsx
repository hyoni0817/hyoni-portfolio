'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const projects = [
  {
    name: 'Health Log',
    period: '2025.05 - 진행중',
    members: '개인 프로젝트',
    role: '기획 · 디자인 · 프론트엔드 · 백엔드 개발 담당',
    stack: ['Next.js', 'React', 'TypeScript', 'React Query', 'Tailwind CSS', 'Storybook', 'Chart.js'],
    introduction: '',
    repository: {
      label: 'GitHub 바로가기',
      url: 'https://github.com/hyoni0817/health-log',
    },
    progress: [
      'App Router 환경에서 가독성과 유지보수성을 높이기 위해 FSD(Feature Sliced Design) 구조를 설계하고 적용',
      '스타일링 및 백엔드 인프라 구축 비용을 최소화하여 비즈니스 로직 및 UX 고도화에 집중',
      '혈당/혈압 데이터 입력 시, 사용자가 별도의 계산이나 확인 절차 없이 현재의 혈당/혈압 수치 상태(정상/주의/위험 등)를 즉각적으로 인지할 수 있도록 시각적 피드백 시스템 구현',
      'Query Key Factory 패턴을 적용해 쿼리 키를 체계적으로 관리하고 데이터 재사용성 극대화',
      'Storybook을 도입하여 실제 API 연결 없이도 독립적인 컴포넌트 개발 환경을 구축하고, 다양한 에러/로딩 상태를 사전에 검증',
    ],
    solution: {
      headline: 'Cursor AI Agent를 활용한 React-to-PDF 기능 설계 및 구현',
      sections: [
        {
          title: '문제 원인',
          items: [
            'react-pdf/renderer는 전용 컴포넌트로 코드를 재작성해야 하는 번거로움이 있었고, html2canvas 기반 방식은 텍스트 검색 불가 및 페이지 분할 시 요소 잘림 현상이 발생',
            '"기존 React 컴포넌트 재사용", "페이지별 헤더/푸터 제어", "PDF 내 텍스트 검색 가능"이라는 세 가지 조건을 동시에 만족하는 솔루션이 부재',
          ],
        },
        {
          title: '해결 과정',
          items: [
            '카카오 기술 컨퍼런스 사례를 연구하고 html2pdf.js와 react-pdf/renderer 내부 소스코드를 분석해 페이지 분할 원리를 파악',
            '1차로 html2canvas + jsPDF 기반 이미지 변환 방식을 시도했지만 텍스트 검색 불가 문제로 최종 구현 방식에서 제외',
            '2차로 Puppeteer 서버 렌더링을 도입해 브라우저 엔진 기반 PDF 생성으로 일관된 품질과 텍스트 검색 기능을 확보',
            'AI 에이전트(Cursor)와 협업해 DOM의 offset 값을 계산하고 페이지별 콘텐츠를 정밀하게 절삭하는 DocumentGroup 컴포넌트를 설계',
          ],
        },
        {
          title: '최종 해결',
          items: [
            'Puppeteer는 PDF 생성만 담당하고, 페이지 분할 로직과 헤더/푸터 삽입은 React 컴포넌트(Document, Page) 단계에서 처리하도록 분리해 유지보수성 향상',
            'table 태그의 페이지 경계 한계를 해결하기 위해 div(role="table") 기반으로 테이블 구조를 재설계해 끊김 없는 테이블 디자인을 구현',
            'Express 서버와 Puppeteer를 결합해 브라우저 환경에 구애받지 않는 안정적인 PDF 추출 파이프라인을 완성',
          ],
        },
        {
          title: '배운 점',
          items: [
            '외부 라이브러리에 의존하기보다 내부 동작 원리를 파헤치며 복잡한 요구사항을 해결할 수 있는 개발을 경험',
            'AI 에이전트에게 단순 코딩을 맡기는 수준을 넘어, 공식 문서와 사례 분석을 바탕으로 더 완성도 높은 결과를 이끌어내는 협업 방식 습득',
          ],
        },
      ],
      link: {
        label: '문제 해결과 관련한 자세한 내용 보러가기',
        url: 'https://dev-sisun.tistory.com/53',
      },
    },
    slides: ['/images/projects/health-log-home.png', '/images/projects/blood-sugar.png'],
    accent: 'from-[#EADFD1] via-[#F6EFE4] to-[#D8E6F7]',
  },
  // {
  //   name: 'Commerce Admin',
  //   period: '2025.03 - 2025.08',
  //   members: '3명',
  //   role: '프론트엔드 개발 · 운영 화면 UX 개선',
  //   stack: ['React', 'TypeScript', 'TanStack Query', 'Chart.js', 'SCSS'],
  //   progress: [
  //     '상품, 주문, 정산 화면을 운영 흐름 중심으로 재배치해 탐색 단계를 줄였습니다.',
  //     '반복 조회가 많은 필터와 테이블 영역을 컴포넌트화해 유지보수 비용을 낮췄습니다.',
  //     '데이터 시각화 구성을 정비해 주요 지표를 한 번에 파악할 수 있도록 개선했습니다.',
  //   ],
  //   solution:
  //     '운영자가 많은 필터 조건을 반복 입력해야 하는 문제가 있었습니다. 조회 조건 저장과 빠른 재적용 패턴을 도입해 작업 시간을 줄이고 실수 가능성을 낮췄습니다.',
  //   slides: ['/images/projects/commerce-admin-dummy.svg', '/images/projects/commerce-admin-dummy-detail.svg'],
  //   accent: 'from-[#D9E7D4] via-[#F4F7ED] to-[#E6E0F6]',
  // },
] as const;

const ProjectSection = () => {
  const [activeSlides, setActiveSlides] = useState<Record<string, number>>({});

  const moveSlide = (projectName: string, direction: number, totalSlides: number) => {
    setActiveSlides((prev) => {
      const current = prev[projectName] ?? 0;

      return {
        ...prev,
        [projectName]: (current + direction + totalSlides) % totalSlides,
      };
    });
  };

  const selectSlide = (projectName: string, slideIndex: number) => {
    setActiveSlides((prev) => ({
      ...prev,
      [projectName]: slideIndex,
    }));
  };

  return (
    <section id="projects" className="scroll-mt-32 px-6 py-16 sm:px-10 lg:px-0">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-(family-name:--font-resolide-serif) text-[clamp(28px,2vw,56px)] font-bold">Projects</h2>
        </div>
      </div>

      <div className="space-y-5">
        {projects.map((project) => {
          const currentSlide = activeSlides[project.name] ?? 0;

          return (
            <article
              key={project.name}
              className="overflow-hidden rounded-[36px] border border-black/8 bg-[#FCFBF7] shadow-[0_24px_70px_rgba(0,0,0,0.08)]"
            >
              <div className="grid gap-0 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
                <div
                  className={`relative min-h-[320px] border-b border-black/8 bg-gradient-to-br ${project.accent} p-4 sm:p-7 xl:min-h-full xl:border-r xl:border-b-0 max-[380px]:p-3.5`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3 max-[380px]:items-start">
                    <div className="min-w-0">
                      <p className="font-(family-name:--font-seoul-namsan) text-[10px] uppercase tracking-[0.24em] text-[#7A736A] min-[381px]:text-[11px] min-[381px]:tracking-[0.3em]">
                        Desktop Showcase
                      </p>
                    </div>
                    <div className="shrink-0 rounded-full border border-black/10 bg-white/70 px-2.5 py-1.5 font-(family-name:--font-seoul-namsan) text-[11px] text-[#5D564D] backdrop-blur min-[381px]:px-3 min-[381px]:py-2 min-[381px]:text-xs">
                      {String(currentSlide + 1).padStart(2, '0')} / {String(project.slides.length).padStart(2, '0')}
                    </div>
                  </div>

                  <div className="rounded-[30px] border border-black/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.84),rgba(255,255,255,0.58))] p-3 shadow-[0_24px_70px_rgba(26,26,26,0.12)] sm:rounded-[34px] sm:p-5">
                    <div className="rounded-[24px] bg-[#ECE4D8] p-2.5 sm:rounded-[30px] sm:p-4">
                      <div className="mx-auto max-w-[720px]">
                        <div className="rounded-[22px] border border-[#171717]/10 bg-[#FFFDF8] p-2.5 shadow-[0_26px_60px_rgba(0,0,0,0.14)] sm:rounded-[26px] sm:p-3">
                          <div className="mb-3 flex items-center justify-between rounded-[16px] bg-[#F4EFE6] px-3 py-2.5 sm:rounded-[18px] sm:px-4 sm:py-3">
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#FF8F7D] sm:h-3 sm:w-3" />
                              <span className="h-2.5 w-2.5 rounded-full bg-[#FFD76A] sm:h-3 sm:w-3" />
                              <span className="h-2.5 w-2.5 rounded-full bg-[#7CD992] sm:h-3 sm:w-3" />
                            </div>
                            {/* <div className="hidden min-w-[220px] rounded-full bg-white px-4 py-2 text-center font-(family-name:--font-seoul-namsan) text-xs text-[#7B746B] sm:block">
                              www.{project.name.toLowerCase().replace(/\s+/g, '-')}.preview
                            </div> */}
                            <div className="rounded-full border border-black/8 bg-white px-2.5 py-1.5 font-(family-name:--font-seoul-namsan) text-[11px] text-[#5D564D] sm:px-3 sm:py-2 sm:text-xs">
                              Desktop
                            </div>
                          </div>

                          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] border border-black/8 bg-[#F2EEE6]">
                            <Image
                              src={project.slides[currentSlide]}
                              alt={`${project.name} project capture ${currentSlide + 1}`}
                              fill
                              className="object-cover object-top"
                              sizes="(max-width: 1279px) 100vw, 50vw"
                            />

                            <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/20 px-2.5 py-1.5 font-(family-name:--font-seoul-namsan) text-[11px] text-white backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-xs">
                              Screen {String(currentSlide + 1).padStart(2, '0')}
                            </div>
                            <button
                              type="button"
                              aria-label={`${project.name} 이전 슬라이드`}
                              onClick={() => moveSlide(project.name, -1, project.slides.length)}
                              className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/18 text-white backdrop-blur transition hover:bg-white/28 xl:flex"
                            >
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M15 18L9 12L15 6" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              aria-label={`${project.name} 다음 슬라이드`}
                              onClick={() => moveSlide(project.name, 1, project.slides.length)}
                              className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/18 text-white backdrop-blur transition hover:bg-white/28 xl:flex"
                            >
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M9 18L15 12L9 6" />
                              </svg>
                            </button>
                          </div>
                        </div>

                        <div className="mx-auto h-4 w-[32%] min-w-[100px] rounded-b-[14px] bg-[#D3C9BC] sm:h-5 sm:min-w-[140px] sm:rounded-b-[16px]" />
                        <div className="mx-auto h-2.5 w-[46%] min-w-[140px] rounded-full bg-[#C5BBAD]/70 blur-[1px] sm:h-3 sm:min-w-[220px]" />
                      </div>
                    </div>

                    <div className="mt-4 rounded-[22px] border border-black/8 bg-[#FBF8F2] p-3 sm:rounded-[24px] sm:p-5">
                      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-3 overflow-hidden min-[381px]:items-center min-[381px]:justify-between xl:flex-row">
                        <div className="flex items-center gap-2 self-start xl:hidden">
                          <button
                            type="button"
                            aria-label={`${project.name} 이전 슬라이드`}
                            onClick={() => moveSlide(project.name, -1, project.slides.length)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/10 bg-white text-[#171717] transition hover:bg-[#F4EFE5] min-[381px]:h-10 min-[381px]:w-10"
                          >
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M15 18L9 12L15 6" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            aria-label={`${project.name} 다음 슬라이드`}
                            onClick={() => moveSlide(project.name, 1, project.slides.length)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/10 bg-white text-[#171717] transition hover:bg-[#F4EFE5] min-[381px]:h-10 min-[381px]:w-10"
                          >
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M9 18L15 12L9 6" />
                            </svg>
                          </button>
                        </div>

                        <div className="grid min-w-0 w-full flex-1 gap-2 sm:grid-cols-2">
                          {project.slides.map((slide, slideIndex) => (
                            <button
                              key={slide}
                              type="button"
                              aria-label={`${project.name} slide ${slideIndex + 1} 보기`}
                              onClick={() => selectSlide(project.name, slideIndex)}
                              className={`flex min-w-0 items-center gap-2.5 rounded-[16px] border px-2.5 py-2.5 text-left transition min-[381px]:gap-3 min-[381px]:rounded-[18px] min-[381px]:px-3 min-[381px]:py-3 ${
                                slideIndex === currentSlide
                                  ? 'border-[#171717]/16 bg-white shadow-[0_10px_24px_rgba(0,0,0,0.06)]'
                                  : 'border-transparent bg-white/55 hover:border-[#171717]/10 hover:bg-white'
                              }`}
                            >
                              <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-[10px] border border-black/6 bg-[#F2EEE6] min-[381px]:h-14 min-[381px]:w-20 min-[381px]:rounded-[12px]">
                                <Image
                                  src={slide}
                                  alt={`${project.name} thumbnail ${slideIndex + 1}`}
                                  fill
                                  className="object-cover object-top"
                                  sizes="(max-width: 380px) 64px, 80px"
                                />
                              </span>
                              <span className="min-w-0">
                                <span className="block font-(family-name:--font-seoul-namsan) text-[10px] uppercase tracking-[0.2em] text-[#8A7F72] min-[381px]:text-[11px] min-[381px]:tracking-[0.24em]">
                                  Screen {String(slideIndex + 1).padStart(2, '0')}
                                </span>
                                <span className="mt-1 block break-words font-(family-name:--font-seoul-namsan) text-[13px] leading-5 text-[#433D35] min-[381px]:text-sm">
                                  {slideIndex === 0 ? '메인 화면' : '상세 화면'}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="min-w-0 px-6 py-7 sm:px-8 sm:py-8">
                  <div className="flex flex-col gap-3 border-b border-black/8 pb-6">
                    <p className={`${notoSansKr.className} text-[11px] uppercase tracking-[0.3em] text-[#8A7F72]`}>
                      Project Overview
                    </p>
                    <h3 className="font-(family-name:--font-seoul-namsan) text-[18px] font-bold leading-8 tracking-[0.02em] text-[#171717] sm:text-[22px]">
                      {project.name}
                    </h3>
                    <p className={`${notoSansKr.className} break-words text-base leading-7 text-[#5B5348] sm:break-keep`}>
                      <span>{project.period}</span>
                      <span>{' | '}</span>
                      <span>{project.members}</span>
                      <br />
                      <span>{project.role} 담당</span>
                    </p>
                    <div className="pt-1">
                      <a
                        href={project.repository.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-4 py-2.5 font-(family-name:--font-seoul-namsan) text-sm text-white transition hover:bg-[#2A2A2A]"
                      >
                        <span>GitHub</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-4 w-4 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 5H19V10" />
                          <path d="M10 14L19 5" />
                          <path d="M19 14V19H5V5H10" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6">
                    <div>
                      <p className={`${notoSansKr.className} text-[12px] tracking-[0.02em] text-[#8A7F72]`}>
                        주요 기술
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#171717]/12 bg-white px-4 py-2 font-(family-name:--font-seoul-namsan) text-sm text-[#312D28]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className={`${notoSansKr.className} text-[12px] tracking-[0.02em] text-[#8A7F72]`}>
                        주요 설계 결정 및 구현 포인트
                      </p>
                      <ul className="mt-3 space-y-3">
                        {project.progress.map((item) => (
                          <li
                            key={item}
                            className={`${notoSansKr.className} flex min-w-0 gap-3 break-words text-base leading-7 text-[#423C34] sm:break-keep`}
                          >
                            <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[#8FABD4]" />
                            <span className="min-w-0">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-black/8 bg-[#F7F1E7] px-6 py-7 sm:px-8 sm:py-8">
                <p className={`${notoSansKr.className} text-[12px] tracking-[0.02em] text-[#8A7F72]`}>
                  주요 문제 해결
                </p>
                {typeof project.solution === 'string' ? (
                  <p
                    className={`${notoSansKr.className} mt-3 max-w-[960px] break-words text-base leading-7 text-[#423C34] sm:break-keep`}
                  >
                    {project.solution}
                  </p>
                ) : (
                  <div className="mt-4 overflow-hidden rounded-[22px] border border-[#171717]/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0.58))]">
                    <div className="border-b border-[#171717]/8 px-5 py-5 sm:px-6">
                      <p className="font-(family-name:--font-seoul-namsan) text-[11px] uppercase tracking-[0.3em] text-[#8A7F72]">
                        Key Resolution
                      </p>
                      <p
                        className={`${notoSansKr.className} mt-3 max-w-[880px] break-words text-[20px] font-bold leading-8 text-[#171717] sm:break-keep`}
                      >
                        {project.solution.headline}
                      </p>
                    </div>

                    <div className="px-5 sm:px-6">
                      {project.solution.sections.map((section) => (
                        <section
                          key={section.title}
                          className="grid gap-3 border-b border-[#171717]/8 py-5 last:border-b-0 lg:grid-cols-[140px_minmax(0,1fr)]"
                        >
                          <div>
                            <p className={`${notoSansKr.className} text-[12px] text-[#8A7F72]`}>{section.title}</p>
                          </div>

                          <ul className="space-y-3">
                            {section.items.map((item) => (
                              <li key={item} className="flex min-w-0 items-start gap-3 text-[#423C34]">
                                <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8FABD4]" />
                                <span
                                  className={`${notoSansKr.className} min-w-0 break-words text-base leading-7 sm:break-keep`}
                                >
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>

                    <div className="border-t border-[#171717]/8 bg-white/45 px-5 py-4 sm:px-6">
                      <a
                        href={project.solution.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`${notoSansKr.className} inline-flex items-center gap-2 text-sm text-[#2B2722] transition hover:text-[#171717]`}
                      >
                        <span>{project.solution.link.label}</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-4 w-4 shrink-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 5H19V10" />
                          <path d="M10 14L19 5" />
                          <path d="M19 14V19H5V5H10" />
                        </svg>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectSection;
