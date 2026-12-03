import { buyAndSellArticle } from './articles/buy-and-sell-article';
import { HandbookGuide } from '../../types/handbook';

// Buying and Selling at the Same Time, A Maryland Guide (November 2026 Edition).
// 12 designed page images (made in ChatGPT from the master style prompt, same
// look as the other guides). Written first for a lead who asked about buying
// and selling together; reusable for every owner who asks.
export const buyAndSellAtTheSameTimeGuide: HandbookGuide = {
  slug: 'buying-and-selling-at-the-same-time-maryland-guide',
  article: buyAndSellArticle,
  title: 'Buying and Selling at the Same Time: A Maryland Guide',
  subtitle: 'Five ways to move to your next home without paying for two.',
  edition: 'November 2026 Edition',
  description: 'The five routes for owners who need to buy and sell at once: sell first, rent back, buy first, a contingent offer, and same day closings. What each one costs, what lenders count, and a checklist to pick yours.',
  category: 'For Sellers',
  estimatedReadMinutes: 7,
  lastUpdated: 'November 2026',
  pageCount: 12,
  coverImage: '/images/guides/buy-and-sell-at-the-same-time-guide/page-01-cover.jpg',
  pdfUrl: '/guides/friedman-team-buy-and-sell-at-the-same-time-guide.pdf',
  whatsInside: [
    'The five routes to move: sell first, rent back, buy first, contingent offer, same day closings',
    'How to find your usable equity before you tour a home',
    'A side by side comparison of cost, risk, and who each route fits',
    'What lenders count and the costs to budget',
    'A seven step decision checklist',
  ],
  pages: [
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-01-cover.jpg', label: 'Cover' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-02.jpg', label: 'Two Houses, One Plan' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-03.jpg', label: 'Your Starting Numbers' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-04.jpg', label: 'Route 1: Sell First' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-05.jpg', label: 'Route 2: Rent Back' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-06.jpg', label: 'Route 3: Buy First' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-07.jpg', label: 'Route 4: Contingent Offer' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-08.jpg', label: 'Route 5: Same Day Closings' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-09.jpg', label: 'The Five Routes Compared' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-10.jpg', label: 'Lenders and Costs' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-11.jpg', label: 'Your Decision Checklist' },
    { image: '/images/guides/buy-and-sell-at-the-same-time-guide/page-12-cta.jpg', label: 'Your Next Step' },
  ],
};
