// Every video shown on /videos is pulled directly from blog post
// frontmatter (youtubeVideoId / youtubeVideoId2, set via the CMS or
// directly in a post's frontmatter) - there is nothing to manually
// maintain here. Publish a post with a video ID set and it appears here
// automatically on the next build.
import { BLOG_POSTS } from '../lib/content';

export interface VideoEntry {
  title: string;
  description: string;
  youtubeId: string;
  isShort?: boolean; // true for vertical YouTube Shorts (9:16) vs standard landscape videos (16:9)
  publishDate: string; // "YYYY-MM-DD"
  sourceSlug: string;
}

// Standalone Shorts that are not tied to a blog post (Friday reels).
// Add the newest at the top; sourceSlug '' means no "read the article" link.
const STANDALONE_SHORTS: VideoEntry[] = [
  {
    title: 'Why Should We Buy From You? Trust Me | Maryland Realtor',
    description: "Why should you buy from me? Trust me. Buying a home in Carroll County, Maryland in 2027? Call or text Kyle Friedman at 443-789-3101 and let's talk about it.",
    youtubeId: '-eyZmrgDYEQ',
    isShort: true,
    publishDate: '2027-01-01',
    sourceSlug: '',
  },
  {
    title: 'You Wanted a House Wrapped Up by Christmas | Maryland Realtor',
    description: "You said you wanted a house wrapped up by Christmas. Say less. Merry Christmas from The Friedman Team. If a new home in Carroll County, Maryland is on your 2027 list, call or text Kyle Friedman at 443-789-3101.",
    youtubeId: 'n0yKSgEpCHw',
    isShort: true,
    publishDate: '2026-12-25',
    sourceSlug: '',
  },
  {
    title: 'Waiting to Hear If Your Buyers Offer Got Accepted | Maryland Realtor',
    description: "The longest hours of my life. Refresh. Refresh. Refresh. Writing offers that win in Carroll County, Maryland. Thinking about buying? Call or text Kyle Friedman at 443-789-3101.",
    youtubeId: 'iNYTgmdFcug',
    isShort: true,
    publishDate: '2026-12-18',
    sourceSlug: '',
  },
  {
    title: 'Client: How Many Days Are You Available? | Maryland Realtor',
    description: "Weekends, weeknights, holidays. I pick up. Buying or selling in Carroll County, Maryland? Call or text Kyle Friedman at 443-789-3101 any day of the week.",
    youtubeId: 'Ko-p7PTe7Rg',
    isShort: true,
    publishDate: '2026-12-11',
    sourceSlug: '',
  },
  {
    title: 'Maryland Sellers: I Know a Guy | Home Inspection Repairs',
    description: "The inspection came back with a list, so we called my guy and kept it moving. 16 showings, 2 offers, under contract in under a month in Pasadena, Anne Arundel County, Maryland. Thinking about selling in 2027? Call or text Kyle Friedman at 443-789-3101.",
    youtubeId: 'XEEkPazztd4',
    isShort: true,
    publishDate: '2026-12-08',
    sourceSlug: '',
  },
  {
    title: 'When Clients Say I Reply Fast | Maryland Realtor Life',
    description: "Off the clock is a strong word. If you text me, I answer. Thinking about moving in 2027? Call or text Kyle Friedman at 443-789-3101.",
    youtubeId: 'NX4cRDme2UE',
    isShort: true,
    publishDate: '2026-12-04',
    sourceSlug: '',
  },
];

const POST_VIDEOS: VideoEntry[] = BLOG_POSTS.flatMap((post) => {
  const entries: VideoEntry[] = [];
  if (post.youtubeVideoId) {
    entries.push({
      title: post.title,
      description: post.metaDescription,
      youtubeId: post.youtubeVideoId,
      isShort: post.youtubeIsShort,
      publishDate: post.publishDate,
      sourceSlug: post.slug,
    });
  }
  if (post.youtubeVideoId2) {
    entries.push({
      title: post.title,
      description: post.metaDescription,
      youtubeId: post.youtubeVideoId2,
      isShort: post.youtubeIsShort2,
      publishDate: post.publishDate,
      sourceSlug: post.slug,
    });
  }
  return entries;
});

export const VIDEOS: VideoEntry[] = [...STANDALONE_SHORTS, ...POST_VIDEOS].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
