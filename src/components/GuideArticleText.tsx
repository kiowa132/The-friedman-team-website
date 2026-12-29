import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { HandbookGuide, GuideSection } from '../types/handbook';
import { HandbookLeadModal } from './HandbookLeadModal';

const SITE_URL = 'https://www.friedmanreteam.com';

// The plain-text version of a guide, under the designed flipbook. Real
// HTML text (headings, tables, FAQ) so Google, ChatGPT, Gemini and other AI
// tools can read, index and quote it.
//
// Kyle 12/3: the guide stays behind the lead form. Free to everyone: the
// short answer, the first section(s) and the FAQ. The rest is shown blurred
// with an unlock button (same form as the flipbook) until the visitor has
// unlocked the guide. The locked sections are marked for Google with
// isAccessibleForFree=false + hasPart cssSelector (Google's supported markup
// for gated content), so ranking is not penalized.
const LOCK_KEY = (slug: string) => `friedman_guide_unlocked_${slug}`;

const Section: React.FC<{ s: GuideSection }> = ({ s }) => (
  <section className="mt-12">
    <h3 className="font-serif text-2xl font-bold text-[#0D2226]">{s.heading}</h3>
    {s.paragraphs?.map((p, j) => (
      <p key={j} className="mt-4 text-base leading-relaxed">{p}</p>
    ))}
    {s.table && (
      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#0F5C63] text-white">
              {s.table.head.map((h, j) => (
                <th key={j} scope="col" className="text-left font-bold px-3 py-2 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.table.rows.map((r, j) => (
              <tr key={j} className={j % 2 ? 'bg-white' : 'bg-[#FAF8F5]'}>
                {r.map((c, k) => (
                  <td key={k} className={`px-3 py-2 whitespace-nowrap ${k === 0 ? 'font-semibold text-[#0D2226]' : ''}`}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    {s.bullets && (
      <ul className="mt-4 space-y-2 list-disc pl-5 text-base leading-relaxed">
        {s.bullets.map((b, j) => (
          <li key={j}>{b}</li>
        ))}
      </ul>
    )}
    {s.note && <p className="mt-3 text-sm italic text-[#1C2B2E]/60">{s.note}</p>}
    {s.kylesTake && (
      <div className="mt-5 p-5 bg-[#0F5C63] text-[#FAF8F5] rounded-sm">
        <p className="text-xs font-bold uppercase tracking-widest text-[#C9A96A] mb-1">Kyle's take</p>
        <p className="text-base leading-relaxed">{s.kylesTake}</p>
      </div>
    )}
  </section>
);

export const GuideArticleText: React.FC<{ guide: HandbookGuide }> = ({ guide }) => {
  const a = guide.article;
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return localStorage.getItem(LOCK_KEY(guide.slug)) === 'true';
    } catch {
      return false;
    }
  });
  const [modalOpen, setModalOpen] = useState(false);
  if (!a) return null;

  const free = Math.max(0, a.freeSections ?? 1);
  const freeSections = a.sections.slice(0, free);
  const lockedSections = a.sections.slice(free);
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const image = guide.coverImage.startsWith('http') ? guide.coverImage : `${SITE_URL}${guide.coverImage}`;

  const handleUnlocked = () => {
    setUnlocked(true);
    setModalOpen(false);
    try {
      localStorage.setItem(LOCK_KEY(guide.slug), 'true');
    } catch {
      // not critical
    }
  };

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title.replace(/’/g, "'"),
      description: guide.description,
      image,
      url,
      mainEntityOfPage: url,
      datePublished: a.datePublished,
      dateModified: a.dateModified,
      isAccessibleForFree: false,
      hasPart: { '@type': 'WebPageElement', isAccessibleForFree: false, cssSelector: '.guide-locked' },
      author: {
        '@type': 'Person',
        name: 'Kyle Friedman',
        url: `${SITE_URL}/about`,
        jobTitle: 'REALTOR',
        worksFor: { '@type': 'RealEstateAgent', name: 'The Friedman Team by Kyle Friedman', url: SITE_URL },
      },
      publisher: { '@type': 'Organization', name: 'The Friedman Team by Kyle Friedman', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <section className="bg-white border-t border-[#0D2226]/10 py-20" aria-labelledby="guide-text-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 text-[#1C2B2E]">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C9A96A]">Read the guide</span>
        <h2 id="guide-text-heading" className="font-serif text-3xl sm:text-4xl font-bold text-[#0D2226] mt-3 leading-tight">
          {guide.title}
        </h2>
        <p className="text-sm text-[#1C2B2E]/60 mt-3">
          By <Link to="/about" className="underline hover:text-[#0F5C63]">Kyle Friedman</Link>, REALTOR, The Friedman Team at eXp Realty. Updated {a.updated}.
        </p>

        <div className="mt-8 p-6 bg-[#FAF8F5] border-l-4 border-[#C9A96A] rounded-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0F5C63] mb-2">The short answer</p>
          <p className="text-base leading-relaxed">{a.answer}</p>
        </div>

        {freeSections.map((s, i) => (
          <Section key={`f${i}`} s={s} />
        ))}

        {lockedSections.length > 0 && (
          unlocked ? (
            lockedSections.map((s, i) => <Section key={`l${i}`} s={s} />)
          ) : (
            <div className="relative mt-4">
              <div className="guide-locked max-h-[520px] overflow-hidden blur-[5px] select-none pointer-events-none" aria-hidden="true">
                {lockedSections.map((s, i) => (
                  <Section key={`l${i}`} s={s} />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/70 to-white" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center px-4 pb-6">
                <Lock className="w-6 h-6 text-[#C9A96A]" />
                <p className="font-serif text-2xl font-bold text-[#0D2226] mt-2">Unlock the full guide</p>
                <p className="text-sm text-[#1C2B2E]/70 mt-1 max-w-md">
                  {lockedSections.length} more {lockedSections.length === 1 ? 'section' : 'sections'}, including{' '}
                  {lockedSections
                    .slice(0, 3)
                    .map((s) => s.heading.replace(/[?.]$/, ''))
                    .join('; ')}
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="mt-4 inline-flex items-center gap-2 px-8 py-4 bg-[#0D2226] hover:bg-[#0F5C63] text-white font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  Unlock my free copy
                </button>
              </div>
            </div>
          )
        )}

        <section className="mt-14">
          <h3 className="font-serif text-2xl font-bold text-[#0D2226]">Frequently asked questions</h3>
          <div className="mt-4 divide-y divide-[#0D2226]/10">
            {a.faq.map((f, i) => (
              <div key={i} className="py-4">
                <h4 className="font-bold text-[#0D2226]">{f.q}</h4>
                <p className="mt-2 text-base leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm italic text-[#1C2B2E]/60">Sources: {a.sources}</p>

        <div className="mt-10 p-6 bg-[#FAF8F5] rounded-sm">
          <p className="font-serif text-xl font-bold text-[#0D2226]">Want the numbers for your exact situation?</p>
          <p className="mt-2 text-base">
            Call or text Kyle Friedman at <a href="tel:4437893101" className="underline">443-789-3101</a>{a.officePhone ? ` (eXp Realty office: ${a.officePhone})` : ''}, or{' '}
            <Link to="/contact" className="underline hover:text-[#0F5C63]">send a message</Link>. See what you could walk away with on the{' '}
            <Link to="/calculators/net-proceeds" className="underline hover:text-[#0F5C63]">net proceeds calculator</Link>.
          </p>
        </div>
      </article>

      {modalOpen && (
        <HandbookLeadModal
          coverImage={guide.coverImage}
          title={guide.title}
          onClose={() => setModalOpen(false)}
          onUnlocked={handleUnlocked}
        />
      )}
    </section>
  );
};
