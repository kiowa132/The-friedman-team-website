// Past transactions Kyle personally represented (buyer or seller side) as
// the licensed agent of record. This is a real credibility/trust signal,
// so it should only ever contain deals Kyle actually closed himself -
// never another agent's production, even with permission, since a
// visitor (and Maryland's real estate license law) will read this page as
// Kyle's own track record.
//
// To add a real closed transaction, add an entry below. Photos should be
// real photos of the property (a listing photo you have rights to use,
// since you represented the deal). Keep priceDisplay approximate/rounded
// if you'd rather not publish an exact sale price.

export interface PastTransaction {
  address: string;
  city: string;
  county: 'Carroll County' | 'Baltimore County' | 'Howard County' | 'Frederick County' | string;
  priceDisplay: string;
  soldDate: string; // "Month YYYY"
  role: 'Listing Agent' | "Buyer's Agent" | 'Dual Agent';
  image?: string;
  beds?: number;
  baths?: number;
  sqft?: number;
}

export const PAST_TRANSACTIONS: PastTransaction[] = [
  {
    address: '7721 Wilson Ave',
    city: 'Parkville, MD 21234',
    county: 'Baltimore County',
    priceDisplay: '$299,000',
    soldDate: 'December 2026',
    role: 'Listing Agent',
    image: '/images/listings/listing-2/hero.jpg',
    beds: 3,
    baths: 2,
    sqft: 1655,
  },
  {
    address: '261 Magothy Bridge Rd',
    city: 'Pasadena, MD 21122',
    county: 'Anne Arundel County',
    priceDisplay: '$470,000',
    soldDate: 'November 2026',
    role: 'Listing Agent',
    image: '/images/listings/261-magothy-bridge-rd/1-print-Magothy-Bridge-Rd-S2909-001.png',
    beds: 5,
    baths: 2.5,
    sqft: 2320,
  },
  {
    address: '315 Park Ave',
    city: 'Salisbury, MD 21801',
    county: 'Wicomico County',
    priceDisplay: '$188,000',
    soldDate: 'October 2026',
    role: 'Listing Agent',
    image: '/images/transactions/315-park-ave-salisbury-md.jpg',
    beds: 6,
    baths: 3,
    sqft: 3080,
  },
];
