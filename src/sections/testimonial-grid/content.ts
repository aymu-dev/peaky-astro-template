/**
 * Types and sample content for the testimonial-grid section. Pass your own
 * copy as props from the page; these defaults only make <TestimonialGrid />
 * render a complete section on its own. Names and quotes are samples.
 */

/** A photo passed in by the page: any image URL plus its alt text. */
export interface Photo {
  src: string;
  alt: string;
}

export interface Testimonial {
  /** The quote, with its own quotation marks. */
  quote: string;
  /** Person's name, under the quote. */
  name: string;
  /** Job title or company, under the name. */
  role: string;
  /** Square avatar; without it a neutral photo slot shows. */
  photo?: Photo;
}

export const defaultTitle = 'Loved by 2,000+ teams';

export const defaultIntro = 'Short notes from the people who use the product every day, in their own words';

export const defaultItems: Testimonial[] = [
  {
    quote: '“The product tidied up how our whole team works. Setup took an afternoon, and the support crew answered every question the same day. Easy to recommend.”',
    name: 'Alex Turner',
    role: 'Operations Lead',
  },
  {
    quote: '“Support is quick and friendly. We now plan across teams in one place and reached our quarterly goals weeks earlier than we had planned.”',
    name: 'Ben Carter',
    role: 'Product Manager',
  },
  {
    quote: '“Switching was one of our best decisions this year. All our numbers sit in one place now, our processes are smoother, and we save hours each week. The team helps whenever we ask.”',
    name: 'Chris Walker',
    role: 'Founder',
  },
  {
    quote: '“We tried a few tools before this one. None were as simple or as dependable, and none helped us raise our output across the whole company like this.”',
    name: 'David Price',
    role: 'Engineer',
  },
  {
    quote: '“A few months in and the results speak for themselves. Repeated tasks run on their own, our workflows are tidy, and we talk to each other more.”',
    name: 'Evan Brooks',
    role: 'Analyst',
  },
  {
    quote: '“It has been central to hitting our goals. The product is easy to learn, and the support team is ready the moment we need them. A partner we trust.”',
    name: 'Frank Hill',
    role: 'Developer',
  },
];
