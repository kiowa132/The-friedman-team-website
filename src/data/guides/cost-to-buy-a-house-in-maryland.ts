import { HandbookGuide } from '../../types/handbook';
import { costToBuyAHouseInMarylandArticle } from './articles/cost-to-buy-a-house-in-maryland-article';

// How Much Does It Cost to Buy a House in Maryland? (January 2027 Edition). Built by code from the guide file in the
// Friedman Brain repo (scripts/guides/site_files.py). Do not edit by hand.
export const costToBuyAHouseInMarylandGuide: HandbookGuide = {
  slug: 'cost-to-buy-a-house-in-maryland',
  article: costToBuyAHouseInMarylandArticle,
  title: "How Much Does It Cost to Buy a House in Maryland?",
  subtitle: "Closing costs, transfer tax and what you need saved, county by county",
  edition: "January 2027 Edition",
  description: "The real costs of buying a home in Carroll, Baltimore, Howard and Frederick counties: state and county taxes, down payment rules, and how much a seller may give you toward your costs.",
  category: "For Buyers",
  estimatedReadMinutes: 10,
  lastUpdated: "December 2026",
  pageCount: 12,
  coverImage: "/images/guides/cost-to-buy-a-house-in-maryland/page-01-cover.jpg",
  pdfUrl: "/guides/friedman-team-cost-to-buy-a-house-in-maryland-guide.pdf",
  whatsInside: [
    "Transfer and recordation taxes for four counties",
    "The break for a first time Maryland buyer, and the form it takes",
    "Down payment rules by loan type",
    "How much a seller may give toward your costs",
    "A worked example of what to have saved, and seven steps before you tour",
  ],
  pages: [
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-01-cover.jpg",
      label: "Cover",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-02.jpg",
      label: "The Short Answer",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-03.jpg",
      label: "Who Pays the Taxes",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-04.jpg",
      label: "The First Time Buyer Break",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-05.jpg",
      label: "What Each County Charges",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-06.jpg",
      label: "Down Payment by Loan",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-07.jpg",
      label: "Inspection, Appraisal, Title",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-08.jpg",
      label: "Property Tax and Insurance",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-09.jpg",
      label: "What a Seller May Give",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-10.jpg",
      label: "What to Have Saved",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-11.jpg",
      label: "Before You Tour",
    },
    {
      image: "/images/guides/cost-to-buy-a-house-in-maryland/page-12-cta.jpg",
      label: "Your Next Step",
    },
  ],
};
