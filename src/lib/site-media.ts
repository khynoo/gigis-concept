// Genay's photos and videos for the homepage slideshow and the gallery page.
// The files are web-size copies stored in Vercel Blob under "website-media/".
export const MEDIA_BASE = "https://mfjzap7fhumsoaf3.public.blob.vercel-storage.com/website-media";

const media = (file: string) => `${MEDIA_BASE}/${file}`;

export interface SiteMedia {
  src: string;
  alt: string;
  kind: "image" | "video";
  /** Still frame shown before a video plays (iPhones don't preview videos). */
  poster?: string;
  /** CSS object-position, to keep faces in frame when cropped. */
  position?: string;
}

const video = (name: string, alt: string, position?: string): SiteMedia => ({
  src: media(`${name}.mp4`),
  poster: media(`${name}.jpg`),
  alt,
  kind: "video",
  position,
});

const photo = (name: string, alt: string): SiteMedia => ({
  src: media(`${name}.jpg`),
  alt,
  kind: "image",
});

/** Homepage "Capturing Moments" slideshow, in order. */
export const heroSlides: SiteMedia[] = [
  video("wedding-dress-to-groom", "Bride with her bouquet walking to the groom", "center 40%"),
  video("yellow-bridal-party", "Bride in white celebrating with bridesmaids in yellow", "center 35%"),
  photo("img_3547", "Bride and groom with Just Married props at the photo booth"),
  video("hampton-social-event-v2", "Guests celebrating at a styled event"),
  photo("img_3549", "Editorial portrait of a bride and groom"),
];

/** Gallery page: photo booth pictures. */
export const photoBoothPhotos: SiteMedia[] = [
  photo("img_3547", "Bride and groom with Just Married props"),
  photo("img_3549", "Editorial bride and groom"),
  photo("img_3546", "Friends at the photo booth in black and white"),
  photo("img_3545", "Couple with Hello Gorgeous props"),
  photo("img_3550", "Couple at a formal event"),
];

/** Gallery page: content creation reels. */
export const contentReels: SiteMedia[] = [
  video("groom-and-groomsmen", "Groom and groomsmen reel"),
  video("burgundy-bridesmaids", "Bridesmaids in burgundy"),
  video("traditional-attire-dance", "Guests dancing in traditional attire"),
  video("yellow-bridal-party-2", "Bridal party in yellow"),
  video("yellow-bridal-party", "Bride celebrating with bridesmaids in yellow"),
  video("bride-bouquet-to-groom", "Bride getting ready and walking to the groom"),
  video("outdoor-ceremony-reception", "Outdoor ceremony and reception"),
  video("couple-dancing", "Couple dancing"),
  video("reception-moment", "Reception moment"),
  video("groom-getting-ready", "Groom and groomsmen getting ready"),
  video("pony-party", "Pink pony-themed birthday party"),
];
