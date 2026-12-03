import React from 'react';
import { Link } from 'react-router-dom';
import { HandbookGuide } from '../types/handbook';

const SITE_URL = 'https://www.friedmanreteam.com';

// The plain-text version of a guide, under the designed flipbook. Real
// HTML text (headings, tables, FAQ) so Google, ChatGPT, Gemini and other AI
// tools can read, index and quote it. Also adds Article + FAQPage structured
// data with Kyle as the author.
export const GuideArticleText: React.FC<{ guide: HandbookGuide }> = ({ guide }) => {
  const a = guide.article;
  if (!a) return null;
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const image = guide.coverImage.startsWith('http') ? guide.coverImage : `${SITE_URL}${guide.coverImage}`;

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
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C9A96A]">Read the full guide</span>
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

        {a.sections.map((s, i) => (
          <section key={i} className="mt-12">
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
        ))}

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
            Call or text Kyle Friedman at <a href="tel:4437893101" className="underline">443-789-3101</a>, or{' '}
            <Link to="/contact" className="underline hover:text-[#0F5C63]">send a message</Link>. See what your home is worth with the{' '}
            <Link to="/calculators/net-proceeds" className="underline hover:text-[#0F5C63]">net proceeds calculator</Link>.
          </p>
        </div>
      </article>
    </section>
  );
};
