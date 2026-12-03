import { GuideArticle } from '../../../types/handbook';

// Plain-text version of The First-Time Homebuyer's Guide (2026 Edition).
// Same facts as the 10 designed pages; this is the text Google and AI tools
// read. Ranges are written out in words because the designed pages print
// them without their range marks (for example "3 to 5 percent").

export const buyerHandbookArticle: GuideArticle = {
  answer:
    'To buy a house in Maryland, start with your finances: most first time buyers put down 3 to 5 percent, budget 2 to 5 percent of the price for closing costs, and keep 1 to 3 months of mortgage payments in savings after closing. Next, get a verified preapproval letter, pick the loan type that fits you, and work with a buyer\'s agent to find a home that meets your needs and write a competitive offer with protective contingencies. Once under contract, complete your inspection, a radon test and the appraisal, then sign at closing, which takes 1 to 2 hours in most Maryland closings.',
  sections: [
    {
      heading: 'How much money do you need to buy a home in Maryland?',
      paragraphs: [
        'Before you start touring homes, understand your financial picture. These are the upfront costs to plan for in Maryland.',
      ],
      bullets: [
        'Down payment: putting 20 percent down avoids PMI, but most first time buyers in Maryland put down 3 to 5 percent.',
        'Closing costs: budget 2 to 5 percent of the purchase price to help cover transfer taxes, recordation fees and title insurance in Maryland.',
        'Cash reserves: lenders want to see 1 to 3 months of mortgage payments in savings after closing.',
      ],
      kylesTake:
        'Ask about the Maryland Mortgage Program (MMP). Eligible first time buyers can get down payment assistance, often as a 0 percent interest, deferred second loan. Amounts and rules change, so confirm the current programs with an MMP approved lender. Ask us and we will connect you.',
    },
    {
      heading: 'What credit score do you need to buy a house in Maryland?',
      paragraphs: [
        'Your credit score directly impacts your interest rate and your loan options. Here is what lenders are looking for.',
      ],
      table: {
        head: ['Credit score', 'Where you stand', 'What it means'],
        rows: [
          ['740 and above', 'Best rates and terms', 'Aim here for the most competitive mortgage options.'],
          ['680 to 739', 'Good standing', 'Most conventional loans are accessible in this range.'],
          ['620 to 679', 'FHA eligible', 'FHA loans are available; rates may be higher.'],
          ['Below 620', 'Improve first', 'Focus on credit building strategies before applying.'],
        ],
      },
      kylesTake:
        'Quick tip: pay revolving balances below 30 percent utilization and avoid opening new credit lines in the 6 months before you apply.',
    },
    {
      heading: 'How much house can I afford? Using the 28/36 rule',
      paragraphs: [
        'The 28/36 rule sets two limits. Your mortgage payment should stay at or below 28 percent of your gross monthly income, and your total monthly debt should stay at or below 36 percent.',
        'Here it is in action with a gross monthly income of $7,000.',
      ],
      table: {
        head: ['Limit', 'Calculation', 'Monthly amount'],
        rows: [
          ['Max mortgage payment', '28% of $7,000', '$1,960'],
          ['Max total monthly debt', '36% of $7,000', '$2,520'],
        ],
      },
      kylesTake:
        'These guardrails protect you from becoming "house poor," owning a home but stretched too thin to enjoy it. Your buyer\'s agent and lender will help you dial in a number that feels right.',
    },
    {
      heading: 'How do you get preapproved for a mortgage in Maryland?',
      paragraphs: [
        'Preapproval is the step that turns you from a casual browser into a serious, credible buyer. In Maryland\'s competitive market it is not optional. It is essential.',
        'Prequalification is a quick estimate based on information you report yourself. It is useful for ballpark budgeting, but it carries little weight with sellers in a competitive market.',
        'Preapproval is a verified letter issued by a lender after reviewing your income, assets and credit history. This is what makes sellers take you seriously. In a competitive Maryland market, a preapproval letter is essentially your ticket to tour homes. Without it, many sellers\' agents will not even schedule a showing.',
      ],
      bullets: [
        'Documents you will need: 2 years of tax returns and W2s.',
        '2 months of bank statements.',
        'Recent pay stubs.',
        'A government issued photo ID.',
      ],
    },
    {
      heading: 'Which mortgage loan is right for a first time buyer? FHA, VA, USDA and conventional',
      table: {
        head: ['Loan type', 'Minimum down', 'Best for'],
        rows: [
          ['Conventional', '3% to 20%', 'Buyers with strong credit'],
          ['FHA', '3.5%', 'First time buyers, credit 580 and above'],
          ['VA', '0%', 'Veterans and active military'],
          ['USDA', '0%', 'Homes in eligible rural and suburban Maryland areas'],
        ],
      },
    },
    {
      heading: 'How do you decide what you need in a home?',
      paragraphs: [
        'With your preapproval in hand, the search begins. Search smart, avoid emotional pitfalls, and make an offer that wins without overpaying. Start with a checklist that separates your needs from your wants.',
        'Needs are your non negotiables, the criteria a home must meet. Be firm here: number of bedrooms, school district, commute distance, accessibility features if needed, and your budget ceiling.',
        'Wants are nice to haves that are great to have but will not make or break the purchase: a home office or bonus room, an updated kitchen or bathrooms, a large yard or outdoor space, an attached garage, or a specific neighborhood feel.',
      ],
      kylesTake:
        'Ranking your list prevents emotional decisions and keeps your search focused, especially when you walk into a gorgeous home that ticks your wants but misses on your needs.',
    },
    {
      heading: 'Why do you need a buyer\'s agent in Maryland?',
      bullets: [
        'Fiduciary duty to you: a buyer\'s agent is legally obligated to represent your best interests, not the seller\'s.',
        'The seller already has representation: the listing agent\'s goal is to get the seller top dollar. You deserve someone on your side.',
        'How your agent is paid is agreed up front: you sign a written buyer agreement before touring homes, and in many sales the seller agrees to cover your agent\'s fee. We walk you through it before you sign.',
      ],
      paragraphs: [
        'Kyle Friedman of The Friedman Team at eXp Realty is a neighborhood expert, problem solver and your dedicated REALTOR from search to closing in Maryland.',
      ],
    },
    {
      heading: 'How do you make a competitive offer on a house in Maryland?',
      bullets: [
        'Earnest money deposit (EMD): a good faith deposit of typically 1 to 3 percent of the purchase price, held in escrow. It signals to the seller that you are serious and financially committed.',
        'Offer price strategy: based on comparable sales, days on market and local demand. Your agent will analyze the data and guide you to a competitive yet smart number.',
        'Protective contingencies: inspection, financing and appraisal contingencies are your safety net. They allow you to exit or renegotiate if something unexpected comes up.',
      ],
      kylesTake:
        'The winning formula: a strong offer balances price, terms and speed, not just the highest number. Sometimes clean terms beat a higher offer.',
    },
    {
      heading: 'What happens after your offer is accepted? Home inspection vs. appraisal',
      paragraphs: [
        'Once you are under contract, the critical stretch runs from the accepted offer to the moment you receive your keys. Two checks matter most.',
        'The home inspection is your personal due diligence check. A licensed inspector examines the structure, systems, roof, electrical, plumbing and more. You can use the results to negotiate repairs or credits.',
        'The home appraisal is ordered by your lender to confirm that the home\'s market value supports the loan amount. If the appraisal comes in low, your contingency protects you.',
      ],
    },
    {
      heading: 'What inspections should you add when buying a home in Maryland?',
      bullets: [
        'Radon test: radon is common in Maryland basements. Always add a radon test (about $150). It is inexpensive protection against a serious health risk.',
        'Termite or WDI inspection: wood destroying insect inspections are standard in Maryland and often required by lenders.',
        'Well and septic inspection: for any home on a private well or septic system. It checks the water supply and the waste system.',
      ],
    },
    {
      heading: 'What happens at closing in Maryland?',
      paragraphs: [
        'Most Maryland closings take 1 to 2 hours. Once all documents are signed and funds are transferred, the home is officially yours. Come prepared, stay calm, and celebrate. You have earned it.',
      ],
    },
    {
      heading: 'Who is The Friedman Team\'s preferred lender?',
      paragraphs: [
        'Financing can feel overwhelming, so we recommend Anthony Poulin with Movement Mortgage (NMLS #2690068), based in Annapolis. Anthony is dedicated to helping homebuyers understand their options, navigate the mortgage process with confidence, and feel supported every step of the way. From preapproval to closing, his goal is to make financing simple, transparent and stress free.',
      ],
      bullets: [
        'Personalized guidance: every buyer\'s financial situation is different. Anthony takes the time to understand your goals and match you with loan options that fit your needs.',
        'Clear communication: questions are always welcome, with straightforward answers, regular updates and guidance throughout the mortgage process.',
        'First time buyer expertise: whether you are using conventional financing, FHA, VA, or exploring down payment assistance programs, Anthony helps you understand your options.',
        'Smooth closings: our team works closely with Anthony to keep transactions organized, on schedule and moving toward a successful closing.',
      ],
    },
    {
      heading: 'Ready to buy your first home in Maryland?',
      paragraphs: [
        'Buying your first home in Maryland is one of the most significant decisions of your life, and you do not have to figure it out alone. The Friedman Team at eXp Realty specializes in helping first time homebuyers in Maryland navigate the process, protect their interests, and get into the right home at the right price.',
        'Contact Kyle Friedman for your free homebuyer strategy session and expert guidance tailored to you. Call or text 443.789.3101, or email Kyle@friedmanreteam.com.',
      ],
    },
  ],
  freeSections: 2,
  faq: [
    {
      q: 'How much do you need for a down payment on a house in Maryland?',
      a: 'Most first time buyers in Maryland put down 3 to 5 percent. Putting 20 percent down avoids PMI, and FHA loans start at 3.5 percent down while VA and USDA loans can require 0 percent down.',
    },
    {
      q: 'How much are closing costs for a buyer in Maryland?',
      a: 'Budget 2 to 5 percent of the purchase price for closing costs. That helps cover Maryland transfer taxes, recordation fees and title insurance.',
    },
    {
      q: 'What is the Maryland Mortgage Program down payment assistance?',
      a: 'The Maryland Mortgage Program (MMP) offers down payment assistance to eligible first time buyers, often as a 0 percent interest, deferred second loan that is repaid when you sell or refinance. Amounts and income limits change, so check current terms with an MMP approved lender.',
    },
    {
      q: 'What credit score do I need to buy a house in Maryland?',
      a: 'A score of 740 or above gets the best rates and terms, and 680 to 739 opens most conventional loans. From 620 to 679 you are FHA eligible, though rates may be higher, and below 620 it pays to improve your credit before applying.',
    },
    {
      q: 'How much house can I afford on my income?',
      a: 'Use the 28/36 rule: keep your mortgage payment at or below 28 percent of gross monthly income and total monthly debt at or below 36 percent. On a $7,000 gross monthly income, that is a maximum mortgage payment of $1,960 and maximum total debt of $2,520 a month.',
    },
    {
      q: 'What is the difference between prequalification and preapproval?',
      a: 'Prequalification is a quick estimate based on information you report yourself, useful for ballpark budgeting but carrying little weight with sellers. Preapproval is a verified lender letter issued after reviewing your income, assets and credit history, and in a competitive Maryland market many sellers\' agents will not schedule a showing without it.',
    },
    {
      q: 'How much earnest money do you put down on a house in Maryland?',
      a: 'An earnest money deposit is typically 1 to 3 percent of the purchase price, held in escrow. It signals to the seller that you are serious and financially committed.',
    },
    {
      q: 'Do I need a radon test when buying a house in Maryland?',
      a: 'Radon is common in Maryland basements, so always add a radon test to your inspection. It costs about $150 and is inexpensive protection against a serious health risk.',
    },
  ],
  sources: "The Friedman Team, The First-Time Homebuyer's Guide, 2026 Edition.",
  updated: 'August 2026',
  datePublished: '2026-08-10',
  dateModified: '2026-12-03',
};
