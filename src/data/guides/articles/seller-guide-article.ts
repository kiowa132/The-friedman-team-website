import { GuideArticle } from '../../../types/handbook';

// Plain-text version of The 2026 Home Seller's Guide (2026 Edition). Same
// substance as the 14 designed pages; this is the text Google and AI tools
// read. Transcribed from the page images in
// public/images/guides/seller-guide-2026.

export const sellerGuideArticle: GuideArticle = {
  answer:
    'To sell a house in Maryland for the most money, price it on what the market will support, using recent comparable sales, competing listings and buyer demand, not an online estimate. Fix the obvious problems buyers will notice, declutter, and launch with professional photography and a full marketing plan so the first few weeks on market bring the most showings and competition. Then judge every offer on your net proceeds, certainty and terms, not just the highest price.',
  freeSections: 2,
  sections: [
    {
      heading: 'Is now a good time to sell my house in Maryland?',
      paragraphs: [
        'One of the first questions homeowners ask is: "Is now a good time to sell?" The answer depends on your circumstances, your home\'s position in the market, and your financial objectives.',
      ],
      bullets: [
        'Your life has changed: marriage, divorce, a growing household, an empty nest, retirement, or relocation.',
        'You have built significant equity: if you have owned your home for several years, your equity may represent a substantial financial opportunity.',
        'Your home no longer fits: you may need more space, or you may be paying for space you no longer use.',
      ],
      kylesTake:
        'The right question to ask is: "Is selling right for me, and how can we position the property to take advantage of the current market?" A strong strategy considers comparable sales, competing listings, buyer demand, and your timeline.',
    },
    {
      heading: 'How much is my Maryland home worth?',
      paragraphs: [
        'Your home\'s value is determined by the market. A professional valuation considers several factors that online estimates simply cannot account for.',
        'The most useful valuation combines data with local market judgment. Online tools do not know about your upgrades, like a new roof, a finished basement or kitchen updates, and they cannot see your competition, meaning what competing homes look like today.',
        'The number that matters is not what Zillow says. It is what a qualified buyer will actually pay based on your home\'s condition, location, competition, and current market dynamics.',
      ],
      bullets: [
        'Comps (recent comparable sales): what have similar homes actually sold for recently?',
        'Location (neighborhood and position): identical floor plans can have dramatically different values by location.',
        'Condition (home condition and updates): renovated and dated homes have very different market values.',
        'Market (current market conditions): interest rates, inventory, and buyer demand all affect value.',
      ],
      kylesTake:
        'Online home value tools do not walk through your house. They do not know about your new roof, your renovated basement, or why your location is more desirable. Do not confuse an estimate with a strategy.',
    },
    {
      heading: 'How do I prepare my house to sell?',
      paragraphs: [
        'Before professional photography and showings begin, your home needs to feel clean, bright, maintained, spacious, and move in ready.',
        'Start with a walkthrough before you list. Walk through the property with a critical eye before spending money on improvements, and focus on what buyers will notice first: curb appeal, the front door, landscaping, paint, flooring, lighting, kitchens, bathrooms, windows, closets, the basement, the garage, and outdoor spaces.',
        'Decluttering is one of the cheapest improvements you can make, because buyers need to picture themselves living there. Consider removing excess furniture, countertop appliances, personal collections, and family photographs.',
      ],
      bullets: [
        'The goal is to make the space feel larger and easier to imagine living in.',
        'Less personal and more neutral.',
        'Clean and well maintained.',
        'Ready for a new owner to move in.',
      ],
      kylesTake:
        'Ask yourself: if I were seeing this home online for the first time, what would make me excited and what would make me hesitate?',
    },
    {
      heading: 'What repairs should I make before selling my house?',
      paragraphs: [
        'One of the biggest mistakes sellers make is assuming they need to renovate everything before selling. The goal is not to create the perfect house. It is to make smart investments that reduce objections and improve how buyers see the home.',
      ],
      table: {
        head: ['Usually worth addressing', 'May not pay off'],
        rows: [
          ['Deferred maintenance', 'Highly personalized renovations'],
          ['Neutral paint', 'Luxury finishes for the area'],
          ['Updated lighting', 'Major kitchen overhauls'],
          ['Landscaping', 'Expensive additions'],
          ['Minor plumbing and electrical', 'Improvements uncommon nearby'],
        ],
      },
      bullets: [
        'Usually worth addressing: fix obvious problems buyers will notice during showings or the inspection.',
        'May not pay off: be careful about major improvements made only to recoup their cost.',
      ],
      kylesTake:
        'Before spending $20,000, ask: "Will this actually increase my home\'s marketability enough to justify the cost?" Sometimes the best investment is not a renovation. It is better presentation and marketing.',
    },
    {
      heading: 'How should I price my house to sell in Maryland?',
      paragraphs: [
        'Pricing is the most important strategic decision you will make. Buyers compare your home against every other property available, and if it is priced above similar homes, they may simply skip it.',
      ],
      bullets: [
        'Too high, and buyers skip it: overpricing discourages buyers and leads to fewer showings, more days on market, and eventual reductions.',
        'Too low, and money is left behind: underpricing may generate offers quickly but could mean leaving significant equity on the table.',
        'Just right, and you have maximum leverage: strategic pricing creates more showings, more interest, more competition, and a better negotiating position.',
      ],
      note:
        'The danger of overpricing: the first few weeks on market are critical. An overpriced listing piles up days on market and buyers assume something is wrong. Fewer showings mean fewer opportunities, and you may end up reducing the price and selling for less than if it had been priced correctly from the start. Multiple reductions tell buyers you were unrealistic, and they may lowball you, knowing you are motivated to sell.',
      kylesTake:
        'Pricing is not about what you need. It is about what the market will support. The goal: value plus demand plus competition plus strategy.',
    },
    {
      heading: 'How do I market my home and get it ready for showings?',
      paragraphs: [
        'Your first showing happens on a screen. Most buyers find your home online before they ever walk through the front door, so your marketing should make buyers want to see the house in person.',
        'Professional photography should highlight natural light, room proportions, architectural details, outdoor spaces, kitchens, bathrooms, views, curb appeal, and unique features. A full marketing plan includes video, aerial photography, floor plans, a property website, social media, digital advertising, the MLS, email marketing, and open houses.',
        'Do not make buyers work to see the house. Accommodate evening, weekend, and short notice showings whenever possible. Every showing is an opportunity.',
      ],
      bullets: [
        'Turn on the lights and open the curtains. Bright rooms feel more welcoming, so let natural light in and make sure every room is properly lit.',
        'Keep it clean and control odors. Pay attention to kitchens, bathrooms, and floors. Avoid strong cooking or pet odors and excessive fragrances.',
        'Remove personal distractions and secure valuables. Give buyers room to imagine the property as their own, and secure jewelry, cash, medication, and important documents.',
      ],
      kylesTake:
        'Your home needs a story. Marketing should answer one question: "Why should a buyer choose this home instead of the other homes they are looking at?"',
    },
    {
      heading: 'How do I choose the best offer on my house?',
      paragraphs: [
        'The highest offer is not always the best offer. A strong seller evaluates the entire offer package: price, financing, appraisal risk, inspection terms, earnest money, closing date, and contingencies.',
        'Getting an offer is exciting, but the question is not "Which offer has the highest number?" It is "Which gives the strongest combination of price, certainty, terms, and net proceeds?" Is the buyer paying cash or financing? How much earnest money? What contingencies exist? Does the closing date work for you? Are they asking for seller contributions? How much appraisal risk is there?',
      ],
      bullets: [
        'Financing and cash position: cash offers eliminate appraisal risk. Strong financing with a solid preapproval reduces uncertainty and speeds up closing.',
        'Contingencies and terms: fewer contingencies mean fewer ways the deal can fall apart. Flexible closing dates and limited seller credits strengthen an offer.',
        'Inspection and appraisal protection: what rights does the buyer have to inspect and renegotiate, and how much protection exists if the property does not appraise at the contract price?',
        'Net proceeds analysis: a $540K offer with large seller credits and more contingencies may net you less than a clean $525K offer with flexible terms.',
      ],
      kylesTake:
        'The goal of negotiation is not to win every point. It is to reach an agreement that protects your interests while keeping the transaction moving forward.',
    },
    {
      heading: 'What happens at the home inspection and appraisal when selling?',
      paragraphs: [
        'Once you are under contract, the transaction is not finished. The inspection and the appraisal are two steps that can significantly affect the deal.',
        'The home inspection looks at the roof, structure, electrical, plumbing, HVAC, windows, basement, appliances, drainage, and safety. Almost every home has something that could be improved. A good strategy separates normal wear and tear from material problems that could affect the buyer\'s decision. The inspection is not about finding a perfect house. The question is which issues actually matter. Not every repair request is reasonable, and not every defect is a dealbreaker.',
      ],
      bullets: [
        'What the appraiser evaluates: comparable sales, property characteristics, location, condition, size, improvements, and current market conditions.',
        'Why it matters: if the buyer is financing, the lender requires the appraisal to confirm the property\'s market value supports the loan amount.',
        'What if it comes in low? Options may include the buyer adding cash, the seller reducing the price, splitting the difference, challenging the appraisal, or renegotiating terms.',
        'Why pricing correctly matters here: a low appraisal creates a difficult conversation, which is another reason pricing strategically from the beginning is so important.',
      ],
      kylesTake:
        'The inspection and appraisal are not obstacles. They are normal parts of the process that require preparation, strategy, and clear communication.',
    },
    {
      heading: 'How much does it cost to sell a house in Maryland, and what happens at closing?',
      paragraphs: [
        'Selling a home is not free. The number that matters is not the sale price. It is your estimated net proceeds after all costs are deducted.',
        'Your net proceeds are affected by your mortgage payoff, REALTOR compensation, Maryland transfer and recordation taxes, settlement expenses, seller concessions, repairs, staging, and moving expenses.',
        'Before closing, several things must come together: the final walkthrough, title and settlement, the mortgage payoff, documents, and funds.',
      ],
      bullets: [
        'Final walkthrough: the buyer confirms the property\'s condition and that agreed repairs have been completed.',
        'Title and settlement: addresses ownership, liens, payoff information, documents, and distribution of funds.',
        'Mortgage payoff and documents: your remaining balance is paid from the proceeds, and you review and sign the documents to transfer ownership.',
        'Funds disbursed: once the transaction is completed and funds are disbursed, the sale is officially complete.',
      ],
      kylesTake:
        'Before listing your home, understand your estimated net proceeds. That number, not the sale price, is what truly matters.',
    },
    {
      heading: 'What should I know before I list my home for sale?',
      paragraphs: [
        'Make sure you have answered these questions before listing. A strong strategy starts with preparation, not a sign in the yard.',
      ],
      bullets: [
        'Financial questions: What is my estimated home value? How much do I owe? What are my selling costs? What are my net proceeds?',
        'Timing questions: Why am I selling? Where am I going next? What timeline do I need? Do I need to buy first?',
        'Property preparation: What repairs should I make? What improvements are not worth the money? Does it need decluttering? Landscaping?',
        'Marketing strategy: Is it professionally photographed? Does the listing tell a compelling story? Are we marketing beyond the MLS?',
        'Pricing strategy: What are the most relevant comps? What is the competition? What price creates the strongest position?',
      ],
      kylesTake:
        'Your home is more than a listing. It is one of your largest financial assets. The right strategy considers your goals, your property, the competition, the market, and the numbers, so it is positioned correctly, draws strong buyer interest, and maximizes your net proceeds.',
    },
    {
      heading: 'What should I do if my house is not selling?',
      paragraphs: [
        'Sometimes a home does not sell as quickly as expected. That does not automatically mean the market is bad. It means we need to find out why. Start with four diagnostic questions.',
      ],
      bullets: [
        'Is the price right? Are buyers seeing enough value at the current price? Have competing homes changed their prices?',
        'Does it show well? Are there condition or presentation issues keeping buyers from connecting with the property?',
        'Is the marketing reaching buyers? Are the photography, description, exposure, and marketing strategy strong enough to generate interest?',
        'What is the competition doing? Have new listings entered the market? Are buyers choosing other properties over yours?',
      ],
      note:
        'Do not just reduce the price automatically. A price reduction can be right, but sometimes the real issue is poor photography, weak presentation, limited showing availability, poorly targeted marketing, or a lack of marketing exposure. The solution should match the problem, and a listing strategy should be reviewed continuously, not just on the day it goes live.',
    },
    {
      heading: 'How do I get a free home valuation in Maryland?',
      paragraphs: [
        'Before you make a decision about selling, look at the numbers. In a free Home Valuation and Seller Strategy Session, Kyle Friedman of The Friedman Team at eXp Realty walks through what your home could realistically be worth, what comparable homes are selling for, which improvements are worth making, how your home should be positioned, your estimated selling costs, and what you could walk away with.',
        'There is no obligation to list. It is a straightforward conversation about your options. Call or text Kyle at 443.789.3101 or email Kyle@friedmanreteam.com.',
      ],
    },
  ],
  faq: [
    {
      q: 'Is now a good time to sell my house in Maryland?',
      a: 'It depends on your circumstances, your home\'s position in the market, and your financial goals. Good signs include a life change, significant equity built over several years, or a home that no longer fits. A strong plan weighs comparable sales, competing listings, buyer demand, and your timeline.',
    },
    {
      q: 'Are online home value estimates like Zillow accurate?',
      a: 'Online tools do not walk through your house, so they miss upgrades like a new roof or renovated basement and cannot see what competing homes look like today. What matters is what a qualified buyer will actually pay based on condition, location, competition, and current market conditions.',
    },
    {
      q: 'What repairs should I make before selling my house?',
      a: 'Fix the obvious problems buyers will notice during showings or the inspection: deferred maintenance, neutral paint, updated lighting, landscaping, and minor plumbing and electrical. Highly personalized renovations, luxury finishes for the area, major kitchen overhauls, and expensive additions may not pay off.',
    },
    {
      q: 'What happens if I overprice my house?',
      a: 'Overpricing leads to fewer showings, more days on market, and eventual price reductions. Buyers assume something is wrong with a home that sits, and multiple reductions can invite lowball offers, so you may end up selling for less than if it had been priced correctly from the start.',
    },
    {
      q: 'Is the highest offer always the best offer when selling a house?',
      a: 'No. Look at the full package: price, financing, appraisal risk, inspection terms, earnest money, closing date, contingencies, and seller credits. A $540K offer with large seller credits and more contingencies may net you less than a clean $525K offer with flexible terms.',
    },
    {
      q: 'What happens if the appraisal comes in lower than the sale price?',
      a: 'If the buyer is financing, the lender needs the appraisal to support the loan amount. Options may include the buyer adding cash, the seller reducing the price, splitting the difference, challenging the appraisal, or renegotiating terms.',
    },
    {
      q: 'How much does it cost to sell a house in Maryland?',
      a: 'Your net proceeds are affected by your mortgage payoff, REALTOR compensation, Maryland transfer and recordation taxes, settlement expenses, seller concessions, repairs, staging, and moving expenses. Understand your estimated net proceeds before you list, because that number, not the sale price, is what truly matters.',
    },
    {
      q: 'What should I do if my house is not selling?',
      a: 'Find out why before cutting the price. Ask whether the price is right, whether the home shows well, whether the marketing is reaching buyers, and what the competition is doing. Sometimes the real issue is photography, presentation, showing availability, or marketing exposure, and the fix should match the problem.',
    },
  ],
  sources: "The Friedman Team, The 2026 Home Seller's Guide, 2026 Edition.",
  updated: 'August 2026',
  datePublished: '2026-08-10',
  dateModified: '2026-12-03',
};
