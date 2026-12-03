import { GuideArticle } from '../../../types/handbook';

// Plain-text version of the Carroll County Town by Town Buyer's Guide
// (October 2026 Edition). Same facts as the 12 designed pages; this is the
// text Google and AI tools read. Source: marketing/october-2026-guide-carroll-county
// in the Friedman Brain repo.
const SOURCE = 'Bright MLS residential closed sales by city, March 25 to September 21, 2026 (medians).';

export const carrollCountyArticle: GuideArticle = {
  answer:
    'Carroll County, Maryland has eleven distinct housing markets. From March 25 to September 21, 2026, median sold prices ranged from $380,000 in Taneytown to $675,000 in Mount Airy, and the typical home went under contract in 6 to 24 days depending on the town. In 8 of the 11 towns the median home sold at or above its original list price, so buyers who are pre approved and ready to move have the edge.',
  sections: [
    {
      heading: 'Carroll County at a glance',
      paragraphs: [
        'Carroll County sits between Baltimore and Frederick, and each of its towns feels and prices differently. Use this guide to narrow your search to two or three towns before you tour a single home.',
        '1,227 homes sold across the 11 towns in this guide in about six months. Median days to contract ran from 6 days (Eldersburg and Sykesville) to 24 days (New Windsor).',
      ],
    },
    {
      heading: 'What you can afford in Carroll County',
      paragraphs: [
        'Your price range comes from your monthly payment. This is the monthly principal and interest at a 30 year fixed rate of 6.95 percent with 10 percent down (Freddie Mac average, September 17, 2026). Taxes, insurance and any mortgage insurance are extra.',
      ],
      table: {
        head: ['Purchase price', 'Loan amount (10% down)', 'Monthly principal and interest'],
        rows: [
          ['$350,000', '$315,000', '$2,085'],
          ['$400,000', '$360,000', '$2,383'],
          ['$450,000', '$405,000', '$2,681'],
          ['$500,000', '$450,000', '$2,979'],
          ['$550,000', '$495,000', '$3,277'],
          ['$600,000', '$540,000', '$3,575'],
        ],
      },
      bullets: [
        'Property tax: county plus state is $1.130 per $100 of assessed value in unincorporated areas like Eldersburg and Finksburg. Each incorporated town adds its own rate. On a $450,000 assessed value that is about $5,085 a year, and up to about $7,605 in Westminster.',
        'Closing costs: plan on about 2 to 3 percent of the purchase price for buyer closing costs, plus homeowners insurance.',
        'A quarter point matters: a 0.25 percent change in your rate moves the payment on a $450,000 purchase by about $68 a month.',
      ],
    },
    {
      heading: 'Westminster, MD',
      paragraphs: [
        'Westminster is the county seat and the largest market in Carroll County. Median sold price $460,000, 10 days to contract, sold at 100.0% of original list. 339 homes sold and 112 were for sale. Town tax is $0.56 per $100, for a total real property rate of $1.690 per $100, the highest in this guide.',
      ],
      kylesTake:
        'Westminster gives you more choice than anywhere else in Carroll, but homes still go under contract in about 10 days, so get pre approved before you tour. Because the tax rate is the highest in the county, run your full monthly cost first.',
    },
    {
      heading: 'South Carroll: Eldersburg, Sykesville and Finksburg',
      bullets: [
        'Eldersburg: median sold price $632,500, 6 days to contract, 100.9% of original list, 82 sold, 24 for sale. Unincorporated, total tax rate $1.130 per $100.',
        'Sykesville: median sold price $550,000, 6 days to contract, 100.0% of original list, 206 sold, 32 for sale. Town tax $0.32, total $1.450 per $100. Less than one month of supply.',
        'Finksburg: median sold price $539,000, 14 days to contract, 99.1% of original list, 59 sold, 19 for sale. Unincorporated, total $1.130 per $100.',
      ],
      kylesTake:
        'This is where buyers compete hardest. In Eldersburg and Sykesville the median home goes under contract in about 6 days, so be ready before the first showing. Finksburg gives you a little more time.',
    },
    {
      heading: 'Hampstead and Manchester',
      bullets: [
        'Hampstead: median sold price $402,500, 8 days to contract, 100.0% of original list, 134 sold, 33 for sale. Town tax $0.22, total $1.350 per $100.',
        'Manchester: median sold price $460,000, 18 days to contract, 100.0% of original list, 71 sold, 28 for sale. Town tax $0.216, total $1.346 per $100.',
      ],
      kylesTake:
        'Hampstead is the value play in northern Carroll. Manchester runs higher and gives you more time at 18 days. Both sell at full price, so lead with a clean, strong offer.',
    },
    {
      heading: 'Mount Airy',
      paragraphs: [
        'Mount Airy sits on the Carroll and Frederick County line along Interstate 70. Median sold price $675,000 (the highest in this guide), 9 days to contract, 100.0% of original list, 171 sold, 48 for sale. On the Carroll side the town tax is $0.1962, for a total of $1.3262 per $100, the lowest of the incorporated towns. Confirm which county an address is in, since the town crosses the line.',
      ],
    },
    {
      heading: 'New Windsor and Taneytown',
      bullets: [
        'New Windsor: median sold price $500,000, 24 days to contract (the slowest pace in this guide), 100.0% of original list, 53 sold, 14 for sale. Town tax $0.2615, total $1.3915 per $100.',
        'Taneytown: median sold price $380,000 (the lowest in this guide), 11 days to contract, 99.8% of original list, 73 sold, 26 for sale. Town tax $0.37, total $1.500 per $100.',
      ],
    },
    {
      heading: 'Union Bridge and Upperco',
      paragraphs: [
        'These are the smallest markets in the guide, so a handful of sales can swing the numbers. Treat them as a direction and ask for the actual recent sales in your budget.',
      ],
      bullets: [
        'Union Bridge: median sold price $387,500, 7 days to contract, 100.0% of original list, 24 sold, 11 for sale. Town tax $0.35, total $1.480 per $100.',
        'Upperco (21155): median sold price $500,000, 20 days to contract, 97.5% of original list, 15 sold, 7 for sale. Carroll side total $1.130 per $100, Baltimore County side $1.212.',
      ],
    },
    {
      heading: 'All Carroll County towns compared',
      table: {
        head: ['Town', 'Median sold price', 'Median days to contract', 'Sold vs. original list', 'Homes sold', 'Months of supply'],
        rows: [
          ['Westminster', '$460,000', '10', '100.0%', '339', '1.9'],
          ['Eldersburg', '$632,500', '6', '100.9%', '82', '1.7'],
          ['Sykesville', '$550,000', '6', '100.0%', '206', '0.9'],
          ['Finksburg', '$539,000', '14', '99.1%', '59', '1.9'],
          ['Hampstead', '$402,500', '8', '100.0%', '134', '1.5'],
          ['Manchester', '$460,000', '18', '100.0%', '71', '2.3'],
          ['Mount Airy', '$675,000', '9', '100.0%', '171', '1.7'],
          ['New Windsor', '$500,000', '24', '100.0%', '53', '1.6'],
          ['Taneytown', '$380,000', '11', '99.8%', '73', '2.1'],
          ['Union Bridge', '$387,500', '7', '100.0%', '24', '2.7'],
          ['Upperco', '$500,000', '20', '97.5%', '15', '2.8'],
        ],
      },
      note: 'Months of supply is homes for sale divided by monthly sales; under 4 months favors sellers. Mount Airy and Upperco cross county lines. Small towns swing.',
    },
    {
      heading: 'How to win an offer in Carroll County right now',
      bullets: [
        'Get fully pre approved. A verified pre approval, not a pre qualification, lets you move the day the right home appears.',
        'Know your town\'s pace. In Sykesville and Eldersburg the median home went under contract in about 6 days; in New Windsor it took 24.',
        'Expect to pay full price in most towns. In 8 of 11 towns the median home sold at or above its original list price.',
        'Talk to your lender about locking your rate once you have a contract.',
      ],
    },
  ],
  faq: [
    {
      q: 'What is the most affordable town in Carroll County, MD?',
      a: 'Taneytown had the lowest median sold price in Carroll County at $380,000 (March to September 2026), followed by Union Bridge at $387,500 and Hampstead at $402,500.',
    },
    {
      q: 'What is the most expensive town in Carroll County?',
      a: 'Mount Airy had the highest median sold price at $675,000, followed by Eldersburg at $632,500 (Bright MLS, March to September 2026).',
    },
    {
      q: 'How fast do homes sell in Carroll County, Maryland?',
      a: 'The median home went under contract in 6 to 24 days depending on the town. Eldersburg and Sykesville were fastest at about 6 days; New Windsor was slowest at 24 days.',
    },
    {
      q: 'What is the property tax rate in Carroll County, MD?',
      a: 'County plus state is $1.130 per $100 of assessed value in unincorporated areas. Incorporated towns add their own rate, so totals run from $1.3262 (Mount Airy, Carroll side) to $1.690 (Westminster) per $100.',
    },
    {
      q: 'Do homes in Carroll County sell over asking price?',
      a: 'In 8 of the 11 towns in this guide, the median home sold at or above its original list price. Eldersburg led at 100.9% of original list.',
    },
    {
      q: 'Is Carroll County a buyer\'s or seller\'s market?',
      a: 'A seller\'s market. Every town had under 3 months of supply (homes for sale divided by monthly sales), and anything under about 4 months favors sellers. Sykesville had less than one month of supply.',
    },
    {
      q: 'How much do I need for closing costs when buying in Carroll County?',
      a: 'Plan on about 2 to 3 percent of the purchase price for buyer closing costs, plus homeowners insurance. Your lender and agent can price both for a specific home.',
    },
    {
      q: 'Which Carroll County towns cross county lines?',
      a: 'Mount Airy crosses into Frederick County and Upperco crosses into Baltimore County. Tax rates and schools depend on which county the exact address is in, so check before you make an offer.',
    },
  ],
  sources: `${SOURCE} Tax rates: Maryland Department of Assessments and Taxation 2025 to 2026 rate sheet. Mortgage rate: Freddie Mac 30 year fixed average, September 17, 2026.`,
  updated: 'October 2026',
  datePublished: '2026-09-21',
  dateModified: '2026-12-03',
};
