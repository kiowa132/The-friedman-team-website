import React from 'react';
import { Phone } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';

interface TeamPageProps {
  onOpenConsultation: () => void;
}

const RoleList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-sm sm:text-base text-[#1C2B2E]/85 leading-relaxed">
        <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[#C9A96A]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const MemberCard: React.FC<{ photo: string; name: string; role: string; tagline: string; items: string[] }> = ({ photo, name, role, tagline, items }) => (
  <div className="bg-white border border-[#C9A96A]/40 shadow-md">
    <div className="aspect-square overflow-hidden">
      <img src={photo} alt={`${name}, ${role}`} className="w-full h-full object-cover" loading="lazy" />
    </div>
    <div className="p-8 sm:p-10 space-y-5">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0F5C63]">{role}</p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D2226]">{name}</h2>
        <div className="w-14 h-0.5 bg-[#C9A96A]" />
      </div>
      <p className="text-sm sm:text-base text-[#1C2B2E]/80 leading-relaxed">{tagline}</p>
      <RoleList items={items} />
    </div>
  </div>
);

export const TeamPage: React.FC<TeamPageProps> = ({ onOpenConsultation }) => {
  usePageMeta(
    'Meet the Team | The Friedman Team',
    'Meet Kyle Friedman, Debra and Alison Pierre: your listing agent, home prep advisor and transaction coordinator at The Friedman Team.'
  );

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4 text-center mb-16">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#0D2226]">Your Team</h1>
        <p className="text-sm sm:text-base text-[#1C2B2E]/80 leading-relaxed">
          Your team is tremendously important. No single person can deliver the care and results you deserve.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">

        <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-[#C9A96A]/40 shadow-md">
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src="/images/kyle-portrait.jpg"
              alt="Kyle Friedman, listing agent with The Friedman Team"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="p-8 sm:p-12 flex flex-col justify-center space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0F5C63]">Your Listing Agent</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0D2226]">Kyle Friedman</h2>
              <div className="w-14 h-0.5 bg-[#C9A96A]" />
            </div>
            <p className="text-sm sm:text-base text-[#1C2B2E]/80 leading-relaxed">
              Kyle leads your sale from the first walkthrough to the settlement table, and he is your one point of contact the whole way.
            </p>
            <RoleList items={[
              'Prices your home and builds the plan',
              'Runs the launch and every showing',
              'Negotiates every offer for you',
            ]} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <MemberCard
            photo="/images/team/debra.jpg"
            name="Debra"
            role="Home Prep Advisor"
            tagline="Gets your house ready for the market."
            items={[
              'A room by room prep plan',
              'Fix it, refresh it or leave it: the calls that pay back',
              'Staging and curb appeal',
              'Trusted vendors lined up',
            ]}
          />
          <MemberCard
            photo="/images/team/alison.jpg"
            name="Alison Pierre"
            role="Transaction Coordinator"
            tagline="Gets you from contract to settlement."
            items={[
              'Every contract deadline tracked',
              'Inspection, appraisal and loan kept on track',
              'Coordination with the title company',
              'Updates until the keys change hands',
            ]}
          />
        </div>

      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center pt-16">
        <button
          onClick={onOpenConsultation}
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#0D2226] hover:bg-[#0F5C63] text-[#FAF8F5] font-bold text-xs uppercase tracking-widest rounded-xs shadow-lg transition-colors"
        >
          <Phone className="w-4 h-4" />
          Schedule a Consultation
        </button>
      </div>
    </div>
  );
};
