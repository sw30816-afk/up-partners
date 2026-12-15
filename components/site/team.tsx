import Image from 'next/image'
import { SectionHeading } from './section-heading'

const MEMBERS = [
  { name: '신민철', role: '대표', src: '/images/ceo-shin.png' },
  { name: '박세원', role: '대표', src: '/images/ceo-park.png' },
]

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="team-title"
          eyebrow="대표 소개"
          title="상담은 대표가 직접 함께합니다"
          description="사업 현황을 직접 듣고, 지금 준비할 수 있는 방향을 함께 정리합니다."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {MEMBERS.map((m) => (
            <li key={m.name} className="lift overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-[4/5] bg-muted">
                <Image
                  src={m.src}
                  alt={`업파트너스 ${m.name} ${m.role}`}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-baseline gap-2 p-6">
                <p className="text-xl font-bold">{m.name}</p>
                <p className="text-sm font-medium text-primary">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
