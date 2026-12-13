// Centralized image and video paths for the Mistake Monster Case Study.

export interface MistakeMonsterGalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
}

export const mistakeMonsterImages = {
  // Hero
  heroCharacter: "/mistake-monster.png",
  coverScreen: "/mistake-monster-cover.png",

  // Section 01–05 Showcase Screens
  playScreens: "/3-play.png",
  kindFeedbackScreens: "/4-kind-feedback.png",
  houseAndWardrobeScreens: "/5-house-and-wardrobe.png",
  grownUpConsentScreens: "/6-grown-up-sign-up-and-consent.png",
  childProfileBadgeScreens: "/7-child-profile-and-badge.png",

  // Section 03: Mo, the character
  moThreeDrafts: "/mistakemonster_3charecters.png",

  // Section 06: Walkthrough videos & posters
  videoKids: "/MM_kids.mp4",
  posterKids: undefined as string | undefined,
  videoGrownups: "/MM_grownups.mp4",
  posterGrownups: undefined as string | undefined,

  // Card phone screens (used in Projects.tsx)
  cardHouse: "/mm_house.jpg",
  cardPlay: "/mm_play.jpg",
  cardWardrobe: "/mm_wardrobe.jpg",
};

export const mistakeMonsterGallery: MistakeMonsterGalleryItem[] = [
  {
    id: "s3",
    src: "/3-play.png",
    width: 2400,
    height: 2400,
    title: "Play",
    caption: "Word Room play flow where the child checks Mo's sentence ('She eated an apple') and taps 'You're right!' or 'You're wrong!'.",
    alt: "Mistake Monster play screens showing Mo asking Is my sentence right for She eated an apple with You're right and You're wrong buttons, then tapping the wrong word",
  },
  {
    id: "s4",
    src: "/4-kind-feedback.png",
    width: 2400,
    height: 2400,
    title: "Kind feedback",
    caption: "Soft peach feedback card ('Oops, Mo had a mistake') and gentle rule explanation ('Nice catch!') without any red fail screen.",
    alt: "Kind feedback screens showing a soft peach Oops Mo had a mistake card for He has a red kite and a violet Nice catch rule card for She ate an apple",
  },
  {
    id: "s5",
    src: "/5-house-and-wardrobe.png",
    width: 2400,
    height: 2400,
    title: "House and wardrobe",
    caption: "Mo's House with the 'Up next' card on top above the rooms, plus Mo's wardrobe where caught mistakes unlock accessories.",
    alt: "Mo's House home screen with Up next Sneaky words above Number Room, Word Room, and Time Machine, alongside Mo's wardrobe showing unlockable outfits",
  },
  {
    id: "s6",
    src: "/6-grown-up-sign-up-and-consent.png",
    width: 2400,
    height: 2400,
    title: "Grown-up sign-up and consent",
    caption: "Step 1 grown-up sign-in and Step 2 parental consent listing what data stays on the device and what the app never does.",
    alt: "Grown-up sign-up screen with Continue with Google or email and consent screen detailing what Mistake Monster keeps and never does",
  },
  {
    id: "s7",
    src: "/7-child-profile-and-badge.png",
    width: 2400,
    height: 2400,
    title: "Child profile and badge",
    caption: "Step 3 child profile asking only for a nickname and age (4 to 12) without a surname, and Step 4 animal helper badge picker.",
    alt: "Child profile screen asking for nickname and age 4 to 12 with a note not to use a surname, plus helper badge picker with six animals",
  },
];
