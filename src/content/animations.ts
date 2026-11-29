export type AnimationCategory = 'Brand films' | 'Explainers' | 'Promos';
export type Animation = {
  slug: string;
  title: string;
  subtitle: string;
  category: AnimationCategory;
  description: string;
  posterAlt: string;
  duration: string;
  width: number;
  height: number;
  surface: string;
  src: string;
  poster: string;
};

// Supplied portfolio films. Runtime and framing are measured from the source files.
export const animations: Animation[] = [
  {
    slug: 'revboost', title: 'RevBoost', subtitle: 'Growth, connected.', category: 'Brand films',
    description: 'An agency reel bringing strategy, creative content and web experiences together through kinetic type and interface-led motion. The original on-screen wording and audio are retained.',
    posterAlt: 'RevBoost reel showing a website mockup and the title Web & Conversions',
    duration: '0:58', width: 720, height: 1280, surface: '#15171d',
  },
  {
    slug: 'wallinks-stickman', title: 'Wallinks', subtitle: 'A little character. A bigger story.', category: 'Brand films',
    description: 'A playful stickman story set in an illustrated art museum, connecting drawn characters, wall art and printing equipment.',
    posterAlt: 'Illustrated stickman in an art museum with three framed portraits',
    duration: '0:31', width: 720, height: 1280, surface: '#e7e1d8',
  },
  {
    slug: 'oneshop', title: 'OneShop', subtitle: 'An offer with energy.', category: 'Promos',
    description: 'A bright retail promotion that moves between offer typography, toys and product compositions. Offers and contact details appear as part of the original portfolio artwork.',
    posterAlt: 'OneShop promotional artwork with large 15 percent off lettering and a basket of toys',
    duration: '0:15', width: 720, height: 1200, surface: '#0395d2',
  },
  {
    slug: 'kap', title: 'KAP', subtitle: 'Complex ideas, made clear.', category: 'Explainers',
    description: 'An Urdu-language school-management story combining classroom visuals, interface scenes and animated text. Original on-screen text is retained.',
    posterAlt: 'KAP school management interface on a laptop with Urdu text and a purple illustrated character',
    duration: '0:41', width: 720, height: 1280, surface: '#10274f',
  },
  {
    slug: 'digiaura', title: 'DigiAura 360', subtitle: 'Connecting the moving parts.', category: 'Explainers',
    description: 'A typography-led explainer that connects content, campaigns, forms and follow-up through a moving funnel and simple visual systems.',
    posterAlt: 'DigiAura 360 animated typography connecting content, campaigns and forms',
    duration: '0:25', width: 720, height: 1280, surface: '#f6f4e9',
  },
  {
    slug: 'timeout-arena', title: 'Timeout Arena', subtitle: 'Bring the court to life.', category: 'Promos',
    description: 'A portrait-format sports promotion combining padel-court action, animated labels and a closing booking offer. Prices shown belong to the original creative and are not a current offer from RevBoost.',
    posterAlt: 'Two players on a red padel court in a Timeout Arena promotional film',
    duration: '0:10', width: 720, height: 1280, surface: '#ad432d',
  },
  {
    slug: 'wallinks', title: 'Wallinks', subtitle: 'From surface to story.', category: 'Explainers',
    description: 'A product explainer using a soft gradient canvas, animated typography and material examples to introduce direct-to-wall printing.',
    posterAlt: 'Wallinks explainer showing a brick surface beneath the words Prints Directly On',
    duration: '0:29', width: 720, height: 1280, surface: '#f5eff1',
  },
  {
    slug: 'instyle-dental', title: 'Instyle Dental', subtitle: 'A clearer way to explain.', category: 'Explainers',
    description: 'A clean Invisalign explainer pairing a dental model with animated text about planning and long-term care.',
    posterAlt: 'Instyle Dental Invisalign animation showing a dental model and explanatory typography',
    duration: '0:14', width: 720, height: 1280, surface: '#f4f4f4',
  },
].map(film => ({
  ...film,
  category: film.category as AnimationCategory,
  src: `/media/animations/${film.slug}.mp4`,
  poster: `/media/animations/${film.slug}-poster.webp`,
}));
