// All images sourced from Anton Morsing's public Instagram
// Files are in /public/ and served from root /

export const IMAGES = {
  // Formula car full side-view at speed - best hero/background image (wide, dramatic)
  hero: '/antonmorsing_1756303867_3708468082115096406_44722036952.jpg',
  // Formula car cornering close-up action shot
  carAction: '/antonmorsing_1759682265_3736808143666820034_44722036952.jpg',
  // Porsche Carrera Cup podium - trophy portrait (close crop)
  podiumPortrait: '/antonmorsing_1747044345_3630793581334621130_44722036952.jpg',
  // Porsche Carrera Cup podium - full body with trophies
  podiumFull: '/antonmorsing_1759682265_3736808143692002467_44722036952.jpg',
  // Danish Supercar League podium - P2 with other drivers
  podiumGroup: '/antonmorsing_1756303867_3708468082106761082_44722036952.jpg',
  // Paddock / garage - behind the scenes with the formula car and team
  paddock: '/antonmorsing_1756303867_3708468082123520589_44722036952.jpg',
  // Portrait - intense look in Sparco base layer after race
  portraitIntense: '/antonmorsing_1755611390_3702659167794029344_44722036952.jpg',
  // Trackside candid - talking with team/family
  trackside: '/antonmorsing_1750178677_3657086267590778737_44722036952.jpg',
  // Casual selfie in car
  casual: '/antonmorsing_1756303867_3708468082106696854_44722036952.jpg',
  // Young karting days - throwback with go-karts
  kartingYouth: '/antonmorsing_1759682265_3736808143666849923_44722036952.jpg',
} as const;

// Ordered array for gallery use - best images first
export const GALLERY_IMAGES = [
  { src: IMAGES.hero, alt: 'Anton Morsing racing at full speed' },
  { src: IMAGES.carAction, alt: 'Anton Morsing cornering in Formula car' },
  { src: IMAGES.podiumPortrait, alt: 'Anton Morsing on the Porsche Carrera Cup podium' },
  { src: IMAGES.podiumFull, alt: 'Anton Morsing with trophies at Porsche Carrera Cup' },
  { src: IMAGES.portraitIntense, alt: 'Anton Morsing portrait after race' },
  { src: IMAGES.podiumGroup, alt: 'Anton Morsing P2 at Danish Supercar League' },
  { src: IMAGES.paddock, alt: 'Behind the scenes in the paddock' },
  { src: IMAGES.trackside, alt: 'Anton Morsing trackside with team' },
  { src: IMAGES.kartingYouth, alt: 'Anton Morsing early karting days' },
  { src: IMAGES.casual, alt: 'Anton Morsing off-track' },
];
