/**
 * Photos used on the template pages: free Unsplash photos, hotlinked from
 * images.unsplash.com (never shipped as files). Each id is credited in
 * PHOTO-CREDITS.md. The people shown are not connected with Peaky, are not the
 * people named beside them, and do not endorse it.
 *
 * To use your own photos, change an id below, or pass any image URL or a file
 * in public/ (e.g. '/images/team.jpg') to the section. Sections fall back to a
 * neutral photo slot when a photo is omitted.
 */
export interface Photo {
  /** Unsplash image id (the part after images.unsplash.com/). */
  id: string;
  alt: string;
}

export const photos = {
  // Testimonial avatars
  samuel: { id: 'photo-1500648767791-00dcc994a43e', alt: 'Man with a beard in a henley top' },
  ethan: { id: 'photo-1507003211169-0a1dd7228f2d', alt: 'Smiling man in a white V-neck T-shirt' },
  jonah: { id: 'photo-1568602471122-7832951cc4c5', alt: 'Smiling man with curly hair and glasses' },
  daniel: { id: 'photo-1506794778202-cad84cf45f1d', alt: 'Man with a beard in a grey shirt' },
  marcus: { id: 'photo-1579983926774-399a9cb765c3', alt: 'Smiling bald man with a beard' },
  derek: { id: 'photo-1590086782792-42dd2350140d', alt: 'Man in a blue crew-neck shirt' },
  // Blog
  laptopCall: { id: 'photo-1739298061758-f950267d6d75', alt: 'A man smiling at his laptop in an office' },
  phoneNeon: { id: 'photo-1576176243977-7c62b6472a31', alt: 'A smartphone held up in pink and blue light' },
  keyboard: { id: 'photo-1518655048521-f130df041f66', alt: 'A keyboard beside a mug and a pen on a desk' },
  deskPlant: { id: 'photo-1714757917761-a9911e29346f', alt: 'A desk with a computer and a plant by a window' },
  deskDenim: { id: 'photo-1544168190-79c17527004f', alt: 'Man in a denim shirt working at a desk in an office' },
  tableLaptop: { id: 'photo-1695891583421-3cbbf1c2e3bd', alt: 'Two men at a table with a laptop' },
  deskMonitor: { id: 'photo-1551434678-e076c223a692', alt: 'Man in a grey sweater working at a desk with a large monitor' },
  phoneGradient: { id: 'photo-1714972384975-fbd4f19b1bb3', alt: 'A smartphone against a bright gradient wall' },
  // Case studies
  glassBuilding: { id: 'photo-1776617130051-5a66d8e6d163', alt: 'A modern glass building with solar panels on the roof' },
  tablet: { id: 'photo-1704652070521-25391cdbbe79', alt: 'Two men at a table looking at a laptop' },
} satisfies Record<string, Photo>;

export type PhotoName = keyof typeof photos;

/** Unsplash CDN URL for a photo at a given width (and optional height crop). */
export function photoUrl(photo: Photo, w: number, h?: number): string {
  const size = h ? `&h=${h}&fit=crop` : '';
  return `https://images.unsplash.com/${photo.id}?auto=format&q=75&w=${w}${size}`;
}

/** An image prop for a section: hotlinked URL plus alt text. */
export interface ImageProp {
  src: string;
  alt: string;
}

/** Builds a section image prop from a photo at a given width (and optional height crop). */
export function image(photo: Photo, w: number, h?: number): ImageProp {
  return { src: photoUrl(photo, w, h), alt: photo.alt };
}
