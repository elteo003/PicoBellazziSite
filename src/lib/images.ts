/** Immagini da Unsplash — licenza gratuita: https://unsplash.com/license */

export type UnsplashImage = {
  /** Path dopo images.unsplash.com, es. photo-1531429745839-827a6a45e040 */
  id: string;
  alt: string;
  credit: string;
  creditUrl: string;
  photoUrl: string;
};

function unsplashSrc(id: string, width: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: {
    id: "photo-1531429745839-827a6a45e040",
    alt: "Interno di una biblioteca giuridica con lampadari e postazioni di studio",
    credit: "Mathew Schwartz",
    creditUrl: "https://unsplash.com/@cadop",
    photoUrl: "https://unsplash.com/photos/onOdABjwC0M",
  },
  philosophy: {
    id: "photo-1595327775795-3e798ac05117",
    alt: "Aula di diritto con scrivanie in legno e sedute",
    credit: "Trnava University",
    creditUrl: "https://unsplash.com/@trnavskauni",
    photoUrl: "https://unsplash.com/photos/k0Z9WDQTBEc",
  },
  experience: {
    id: "photo-1568092806323-8ec13dfa9b92",
    alt: "Interno di un'aula tribunale con architettura classica",
    credit: "David Veksler",
    creditUrl: "https://unsplash.com/@davidveksler",
    photoUrl: "https://unsplash.com/photos/HpmDAS1Dozs",
  },
  assistance: {
    id: "photo-1571055931484-22dce9d6c510",
    alt: "Sedie da ufficio in una sala riunioni professionale",
    credit: "Brusk Dede",
    creditUrl: "https://unsplash.com/@bruskrd",
    photoUrl: "https://unsplash.com/photos/tjd5CfdDPRA",
  },
} as const satisfies Record<string, UnsplashImage>;

export function getUnsplashSrc(
  image: UnsplashImage,
  width: number,
): string {
  return unsplashSrc(image.id, width);
}
