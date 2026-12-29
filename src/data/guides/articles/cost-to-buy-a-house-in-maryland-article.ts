import { GuideArticle } from '../../../types/handbook';

// Text version of "How Much Does It Cost to Buy a House in Maryland?" (January 2027 Edition). Built by code from the guide file in the Friedman Brain
// repo (scripts/guides/site_files.py). Change the guide file and build again; do not edit this by hand.
export const costToBuyAHouseInMarylandArticle: GuideArticle = {
  answer: "Plan on your down payment plus closing costs, which Freddie Mac puts at 2 to 5% of the price nationally. The 2 to 3% you may hear is the low end. In Maryland a big piece of that is transfer and recordation tax. It changes by county, and buyer and seller share it equally unless the contract or the law says otherwise. If this will be the first home you own and live in here, the law puts those taxes on the seller, though the contract can shift the county part back to you.",
  sections: [
    {
      heading: "Who pays Maryland's transfer taxes",
      paragraphs: [
        "Two kinds of tax are due when a Maryland home changes hands. The transfer tax is a percent of the price. The recordation tax is the charge for putting the deed on record.",
        "The state transfer tax is 0.5% of the price. Some counties add their own transfer tax on top, and every county sets its own recordation rate.",
        "Unless your contract or the law says otherwise, you and the seller split all of it equally. That makes it something you can negotiate, so read that line of the contract before you sign.",
      ],
      note: "Source: Maryland Code, Tax-Property 13-203 and Real Property 14-104. Checked December 2026.",
      kylesTake: "Don't assume who pays. Get the split in writing in your offer.",
    },
    {
      heading: "The first time Maryland buyer break",
      paragraphs: [
        "If you have never owned a home in Maryland that you lived in as your main home, the state transfer tax drops to 0.25% and the seller pays all of it.",
        "The seller also pays the recordation tax and the county transfer tax, unless you both agree in the contract that the seller will not.",
      ],
      bullets: [
        "A home you owned in another state does not count against you.",
        "You have to plan to live in the home.",
        "If two people buy together, each one has to qualify. Someone who only signs on the loan to help and will not live there does not have to.",
        "Each buyer, or their agent, signs under oath that they qualify.",
      ],
      note: "Source: Maryland Code, Real Property 14-104 and Tax-Property 13-203. Checked December 2026.",
    },
    {
      heading: "What each county charges",
      paragraphs: [
        "The recordation tax is charged on each $500 of the price, or part of it. These are the rates for each $500.",
      ],
      table: {
        head: ["County", "Recordation", "Transfer tax"],
        rows: [
          ["Carroll", "$6.50", "None"],
          ["Baltimore County", "$2.50", "1.5%"],
          ["Howard", "$2.50", "1.25%"],
          ["Frederick", "$7.00", "None"],
        ],
      },
      note: "Baltimore County does not charge its transfer tax on the first $22,000 when the buyer will live in the home. Sources: the four county governments and the Department of Legislative Services. Checked December 2026.",
    },
    {
      heading: "The taxes on a typical home",
      paragraphs: [
        "Here is what the state and county taxes come to at the middle sale price in each county, and what an equal split costs you.",
        "Carroll and Frederick have no county transfer tax, but their recordation rates are higher. So compare the total, not one rate.",
      ],
      bullets: [
        "A first time Maryland buyer's half can be $0, as long as the contract leaves these taxes with the seller.",
      ],
      table: {
        head: ["County", "Price", "Taxes", "Half"],
        rows: [
          ["Carroll", "$490,000", "$8,820", "$4,410"],
          ["Baltimore Co.", "$390,000", "$9,420", "$4,710"],
          ["Howard", "$640,000", "$14,400", "$7,200"],
          ["Frederick", "$517,500", "$9,832.50", "$4,916.25"],
        ],
      },
      note: "Prices are state records of owner occupied sales, July 2025 to March 2026. We worked out the taxes from the published rates. A title company confirms the exact figures for your home. Source: State Department of Assessments and Taxation. Checked December 2026.",
    },
    {
      heading: "Down payment by loan type",
      paragraphs: ["You do not need 20% down to buy. Here is where each loan starts."],
      bullets: [
        "Conventional: as low as 3% of the price if you qualify, up to 20% or more.",
        "FHA: as low as 3.5% of the price.",
        "VA, for eligible veterans and service members: zero down is possible when the price is not above the appraised value. There is a one time funding fee on a first use: 2.15% with less than 5% down, 1.5% with 5% or more, and 1.25% with 10% or more. With less than 5% down, a later use is 3.3%. If you receive VA compensation for a service connected disability, you do not pay it.",
        "USDA: 100% financing in eligible rural areas, if your income is no more than 115% of the area median. It has its own mortgage insurance charge, at closing and every month.",
        "Ask any lender about the Maryland Mortgage Program (MMP), the state's help for eligible buyers. Amounts and rules change, so confirm them with an MMP approved lender.",
      ],
      note: "Sources: Freddie Mac, HUD, VA and USDA. Checked December 2026.",
      kylesTake: "Twenty percent down is not a requirement for most buyers. It lets you skip mortgage insurance, but that is a choice, not a rule.",
    },
    {
      heading: "Mortgage insurance",
      paragraphs: ["Mortgage insurance protects the lender, not you. It is the trade for putting less down."],
      bullets: [
        "Conventional: usual when you put down less than 20%. You may ask to end it when the loan reaches 80% of the home's original value. It ends by itself at 78% if your payments are current.",
        "FHA: 1.75% of the base loan up front, plus a yearly charge in your monthly payment. With the smallest down payment on a 30 year loan up to $726,200, that is 0.55% of the loan a year, for the life of the loan.",
      ],
      note: "Sources: CFPB, and HUD Mortgagee Letter 2023-05. Checked December 2026.",
    },
    {
      heading: "Inspection, appraisal and title",
      paragraphs: [
        "Earnest money is the deposit that goes with your offer. It is not an extra cost: it counts toward what you owe at closing.",
      ],
      bullets: [
        "The lender's title policy is usually required. The owner's policy, the one that protects you, is your choice.",
        "Your lender must give you the Closing Disclosure, the final list of costs, at least three business days before closing. Compare it with your first estimate line by line.",
      ],
      table: {
        head: ["Cost", "National range"],
        rows: [
          ["Earnest money", "1% to 2% of price"],
          ["Home inspection", "$300 to $500"],
          ["Appraisal", "$450 to $700"],
          ["Title insurance", "0.5% to 1% of price"],
        ],
      },
      note: "These are national figures, not Maryland quotes. Sources: Freddie Mac and CFPB. Checked December 2026.",
      kylesTake: "The inspection and the appraisal are paid early, and you do not get that money back if the deal falls through. Budget for paying for an inspection more than once.",
    },
    {
      heading: "Property tax and home insurance",
      paragraphs: [
        "Your lender usually collects both with your monthly payment, and asks for some of it up front at closing. It may hold a cushion of up to two months.",
        "This is the state and county property tax for a year if the home is assessed at the price shown. A town adds its own tax.",
      ],
      bullets: [
        "Home insurance: in the state's own comparison, the middle sample premium ran from $1,223 a year in Frederick to $1,755 in Columbia. The lowest and highest quotes for the same house were thousands apart, so get more than one.",
      ],
      table: {
        head: ["County", "Price", "A year", "A month"],
        rows: [
          ["Carroll", "$490,000", "$5,537", "$461"],
          ["Baltimore Co.", "$390,000", "$4,727", "$394"],
          ["Howard", "$640,000", "$8,717", "$726"],
          ["Frederick", "$517,500", "$6,324", "$527"],
        ],
      },
      note: "We worked out the tax from the 2026 to 2027 rates. The assessed value can differ from your price. Sources: State Department of Assessments and Taxation, Howard County, Maryland Insurance Administration, CFPB rules. Checked December 2026.",
      kylesTake: "I tell every buyer I work with to file for the Homestead Tax Credit as soon as they are settled in. It limits how fast your taxable assessment can rise, but only if you apply.",
    },
    {
      heading: "How much a seller may give",
      paragraphs: [
        "A seller can agree to pay part of your closing costs. Your loan sets the limit. Conventional and FHA help cannot top your real costs or be your down payment.",
      ],
      bullets: [
        "Conventional, for a home you will live in: 3% of the price when the loan is more than 90% of the home's value, 6% when it is 75.01% to 90%, and 9% when it is 75% or less.",
        "FHA: up to 6% of the price.",
        "VA: seller concessions of no more than 4% of the home's reasonable value. Credits for the loan's closing costs are not limited.",
      ],
      note: "On a conventional loan, a smaller down payment means a smaller seller credit is allowed. A lender confirms the limit for your loan. Sources: Fannie Mae, HUD and VA. Checked December 2026.",
      kylesTake: "Ask for a credit before you ask for a lower price. When rates are high, a credit used to lower your rate can help your payment more than the same dollars off the price.",
    },
    {
      heading: "What to have saved: an example",
      paragraphs: [
        "An example, not a quote: a $490,000 home in Carroll County with 5% down, using the higher end of the national ranges. The insurance is a middle sample from the state.",
      ],
      bullets: [
        "Still to add: lender fees, the title company's fees, the property tax deposit, and interest to the end of the month. Your lender and title company give you those.",
        "For the buyer who owned before, the costs in the table are about 2.5% of the price without the down payment. The fees above push it higher.",
        "A first time buyer's half of the taxes is $0 when the contract leaves them with the seller. If the contract puts the county part on you, add up to $6,370.",
      ],
      table: {
        head: ["Cost", "Owned before", "First time"],
        rows: [
          ["Down payment", "$24,500", "$24,500"],
          ["Half the taxes", "$4,410", "$0, see below"],
          ["Title insurance", "$4,900", "$4,900"],
          ["Inspection", "$500", "$500"],
          ["Appraisal", "$700", "$700"],
          ["Home insurance", "$1,501", "$1,501"],
          ["Total before fees", "$36,511", "$32,101"],
        ],
      },
      kylesTake: "Keep 1 to 3 months of mortgage payments in savings after closing. Not every loan requires it, so ask your lender about yours.",
    },
    {
      heading: "Seven steps before you tour",
      paragraphs: ["Work through these in order. Each one takes out a guess."],
      bullets: [
        "Get pre approved, so you know your real budget.",
        "Ask the lender about first time buyer programs and the Maryland Mortgage Program.",
        "Get the full monthly number: loan, taxes, insurance and mortgage insurance.",
        "Find out if you count as a first time Maryland buyer.",
        "Look up the transfer and recordation taxes for your county.",
        "Set aside cash for the deposit, the inspection and the appraisal. They come first.",
        "Ask how much closing help your loan allows before you write an offer.",
      ],
      kylesTake: "Never trust wiring instructions that come only by email. Call a number you already know is real before you send any money, because a wire is very hard to get back.",
    },
  ],
  freeSections: 2,
  faq: [
    {
      q: "How much are closing costs for a buyer in Maryland?",
      a: "Freddie Mac puts closing costs at 2 to 5% of the price nationally. The 2 to 3% you may hear is the low end, so keep room above it. In Maryland, transfer and recordation taxes are a big part, and they change by county. Your lender and title company give you the exact figure.",
    },
    {
      q: "Who pays transfer tax in Maryland, the buyer or the seller?",
      a: "They share it equally unless the contract or the law says otherwise. For a first time Maryland home buyer who will live in the home, the seller pays it unless the contract says otherwise. The state part is always the seller's for that buyer.",
    },
    {
      q: "Do first time buyers pay transfer tax in Maryland?",
      a: "If you never owned your main home in Maryland and will live in this one, the state transfer tax drops from 0.5% to 0.25% and the seller pays all of it. The seller pays the county part too, unless your contract moves it to you. Each buyer, or their agent, signs under oath that they qualify.",
    },
    {
      q: "I owned a home in another state. Am I a first time Maryland buyer?",
      a: "You can be. The law looks at whether you have owned a home in Maryland that was your main home. You also have to plan to live in the one you are buying.",
    },
    {
      q: "What is recordation tax in Maryland?",
      a: "It is a charge for putting the deed on record. Each county sets the rate for each $500 of the price: $6.50 in Carroll, $2.50 in Baltimore County, $2.50 in Howard and $7.00 in Frederick.",
    },
    {
      q: "Which of these counties charge their own transfer tax?",
      a: "Baltimore County charges 1.5% and Howard County charges 1.25%. Carroll and Frederick do not charge one.",
    },
    {
      q: "Can the seller pay my closing costs?",
      a: "Yes, if the seller agrees, up to a limit set by your loan. FHA allows up to 6% of the price. Conventional allows 3%, 6% or 9%, depending on how much you put down.",
    },
    {
      q: "How much should I put down on a house?",
      a: "Conventional starts at 3% if you qualify, and FHA starts at 3.5%. Putting down less than 20% on a conventional loan usually means mortgage insurance. A lender can show you the payment both ways.",
    },
    {
      q: "Do VA buyers pay a funding fee?",
      a: "Most do. On a first use it is 2.15% with less than 5% down, 1.5% with 5% or more, and 1.25% with 10% or more. With less than 5% down, a later use is 3.3%. Buyers who receive VA compensation for a service connected disability do not pay it.",
    },
    {
      q: "When will I know my final closing costs?",
      a: "Your lender must give you the Closing Disclosure at least three business days before closing. It lists every cost.",
    },
  ],
  sources: "Maryland Code, Tax-Property 12-103 and 13-203, Real Property 14-104; Carroll, Baltimore, Howard and Frederick county governments; State Department of Assessments and Taxation; Department of Legislative Services; Maryland Insurance Administration; HUD; VA; USDA; Fannie Mae; Freddie Mac; CFPB. Pages checked December 2026.",
  updated: "December 2026",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  officePhone: "888-860-7369",
};
