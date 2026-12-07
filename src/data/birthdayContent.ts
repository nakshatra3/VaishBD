/* ==========================================================================
   birthdayContent.ts — THE ONLY FILE YOU NEED TO EDIT
   --------------------------------------------------------------------------
   Every word, photo and song on the website comes from this file.

   • Text written inside [square brackets] is a PLACEHOLDER. The site shows it
     in a soft dashed style so it is easy to spot. Replace the whole thing,
     brackets included, with the real words.
       before:  value: '[Her favourite flower]'
       after:   value: 'Jasmine'
     Tip: search this file for "[" to find every placeholder left.

   • Photos: put real photos in  public/assets/photos/  and change the `src`
     here, e.g.  src: 'assets/photos/childhood-1.jpg'
     (no leading slash). Set `placeholder: false` once it is a real photo.

   • Lists (timeline, gallery, wishes, cards…) can grow or shrink — just add
     or remove items. Keep the commas between them.
   ========================================================================== */

export interface Photo {
  /** Path inside /public, without a leading slash. */
  src: string
  /** Short description for screen readers. */
  alt: string
  caption?: string
  /** true = temporary image. Shows a small "Placeholder" tag on the site. */
  placeholder?: boolean
}

/** Helper for temporary images — keeps this file short. */
const ph = (file: string, alt: string, caption?: string): Photo => ({
  src: `assets/photos/placeholders/${file}.svg`,
  alt,
  caption,
  placeholder: true,
})

/* -------------------------------------------------------------------------- */
/* General                                                                     */
/* -------------------------------------------------------------------------- */

export const site = {
  name: 'Vaishnavi',
  pageTitle: 'Happy Birthday, Vaishnavi',
  /** Shown in the navigation bar. */
  monogram: 'V',
  /** The people behind the surprise. */
  from: ['Mayur', 'Nakshatra', 'Prerna'],
}

export const navigation = [
  { id: 'meet', label: 'Meet her' },
  { id: 'journey', label: 'Journey' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'mayur', label: 'Mayur' },
  { id: 'siblings', label: 'Siblings' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'surprise', label: 'Surprise' },
]

/* -------------------------------------------------------------------------- */
/* Section 1 — Invitation envelope                                             */
/* -------------------------------------------------------------------------- */

export const invitation = {
  addressedTo: 'For Vaishnavi',
  message: 'Someone very special deserves a day that is just as special.',
  button: 'Open your surprise',
  hint: 'Sound on, if you can',
}

/* -------------------------------------------------------------------------- */
/* Section 2 — Birthday reveal                                                 */
/* -------------------------------------------------------------------------- */

export const reveal = {
  greeting: 'Happy Birthday,',
  name: 'Vaishnavi!',
  subtitle: 'Today is entirely, beautifully about you.',
  /** e.g. '14 March 2027' — leave the brackets until you know the format you like. */
  date: '[Her birthday date]',
  kicker: 'A celebration of',
  heroPhoto: ph('hero', 'A favourite portrait of Vaishnavi', 'Hero portrait'),
  scrollCue: 'Begin her story',
  photoNote: 'the birthday girl',
}

/* -------------------------------------------------------------------------- */
/* Section 3 — Meet Vaishnavi (the heart of the site)                          */
/* -------------------------------------------------------------------------- */

export const meet = {
  kicker: 'The heart of it all',
  title: 'Meet Vaishnavi',
  intro:
    '[Two or three sentences that capture who Vaishnavi is — the first thing you would tell someone who has never met her.]',
  portrait: ph('portrait', 'Portrait of Vaishnavi', 'Portrait'),
  candid: ph('candid', 'Vaishnavi laughing in a candid moment', 'A candid moment'),
  /** A line in her own voice, or something she always says. */
  quote: '[Something she always says]',

  /** Headings inside this section */
  labels: {
    interests: 'What she loves',
    favourites: 'A few of her favourite things',
    achievements: 'Achievements and milestones',
    littleThings: 'Little things that make her, her',
  },

  qualities: [
    { title: 'Her personality', text: '[Describe her personality in a few warm lines.]' },
    { title: 'Her smile', text: '[What her smile does to a room.]' },
    { title: 'Her qualities', text: '[The qualities everyone admires in her.]' },
    { title: 'Her heart', text: '[How she cares for the people around her.]' },
  ],

  interests: [
    '[Hobby or interest]',
    '[Hobby or interest]',
    '[Hobby or interest]',
    '[Hobby or interest]',
    '[Hobby or interest]',
    '[Hobby or interest]',
  ],

  favourites: [
    { label: 'Colour', value: '[Her favourite colour]' },
    { label: 'Flower', value: '[Her favourite flower]' },
    { label: 'Food', value: '[Her favourite food]' },
    { label: 'Song', value: '[Her favourite song]' },
    { label: 'Film or book', value: '[Her favourite film or book]' },
    { label: 'Place', value: '[Her favourite place]' },
    { label: 'Season', value: '[Her favourite season]' },
    { label: 'Festival', value: '[Her favourite festival]' },
  ],

  achievements: [
    { year: '[Year]', title: '[Achievement or milestone]', text: '[One line about why it mattered.]' },
    { year: '[Year]', title: '[Achievement or milestone]', text: '[One line about why it mattered.]' },
    { year: '[Year]', title: '[Achievement or milestone]', text: '[One line about why it mattered.]' },
  ],

  littleThings: [
    '[A little habit that is so her]',
    '[Something she does that makes everyone smile]',
    '[A tiny detail only the people closest to her notice]',
    '[A small thing she does that means a lot]',
  ],
}

/* -------------------------------------------------------------------------- */
/* Section 4 — Her beautiful journey (timeline)                                */
/* -------------------------------------------------------------------------- */

export const journey = {
  kicker: 'Chapter by chapter',
  title: 'Her beautiful journey',
  intro: 'A few of the chapters that made her who she is. Tap any chapter to read more.',
  milestones: [
    {
      period: '[Year]',
      title: 'Childhood',
      summary: '[A sentence about little Vaishnavi.]',
      story: '[A longer memory from her childhood — where she grew up, what she loved, a story the family still tells.]',
      photo: ph('journey-childhood', 'Vaishnavi as a child', 'Childhood'),
    },
    {
      period: '[Years]',
      title: 'School days',
      summary: '[A sentence about her school years.]',
      story: '[Friends, teachers, favourite subjects, a moment she is proud of.]',
      photo: ph('journey-school', 'Vaishnavi during school', 'School days'),
    },
    {
      period: '[Years]',
      title: 'College',
      summary: '[A sentence about her college years.]',
      story: '[What she studied, who she met, what she discovered about herself.]',
      photo: ph('journey-college', 'Vaishnavi at college', 'College'),
    },
    {
      period: '[Year]',
      title: 'An important experience',
      summary: '[A defining experience in her life.]',
      story: '[Tell the story of an experience that changed or shaped her.]',
      photo: ph('journey-experience', 'An important experience', 'An important experience'),
    },
    {
      period: '[Year]',
      title: 'A special celebration',
      summary: '[A celebration she will never forget.]',
      story: '[Describe the day — who was there and what made it special.]',
      photo: ph('journey-celebration', 'A special celebration', 'A special celebration'),
    },
    {
      period: '[Year]',
      title: 'A personal milestone',
      summary: '[A milestone she reached.]',
      story: '[What it took, and why everyone is proud of her.]',
      photo: ph('journey-milestone', 'A personal milestone', 'A personal milestone'),
    },
    {
      period: '[This year]',
      title: 'Recent memories',
      summary: '[Something lovely from this past year.]',
      story: '[A recent memory that sums up the year she has had.]',
      photo: ph('journey-recent', 'A recent memory', 'Recent memories'),
    },
  ],
}

/* -------------------------------------------------------------------------- */
/* Section 5 — Gallery                                                         */
/* -------------------------------------------------------------------------- */

export const gallery = {
  kicker: 'Moments worth keeping',
  title: 'A gallery of memories',
  intro: 'Tap any photograph to open it, or press play for a slideshow.',
  /** Seconds each photo stays on screen in slideshow mode. */
  slideshowSeconds: 4,
  categories: [
    {
      name: 'Childhood',
      photos: [
        ph('gallery-childhood-1', 'Childhood photo', '[Caption for this photo]'),
        ph('gallery-childhood-2', 'Childhood photo', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Family',
      photos: [
        ph('gallery-family-1', 'Family photo', '[Caption for this photo]'),
        ph('gallery-family-2', 'Family photo', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Friends',
      photos: [
        ph('gallery-friends-1', 'Photo with friends', '[Caption for this photo]'),
        ph('gallery-friends-2', 'Photo with friends', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Travel',
      photos: [
        ph('gallery-travel-1', 'Travel photo', '[Caption for this photo]'),
        ph('gallery-travel-2', 'Travel photo', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Celebrations',
      photos: [
        ph('gallery-celebrations-1', 'Celebration photo', '[Caption for this photo]'),
        ph('gallery-celebrations-2', 'Celebration photo', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Festivals',
      photos: [
        ph('gallery-festivals-1', 'Festival photo', '[Caption for this photo]'),
        ph('gallery-festivals-2', 'Festival photo', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Everyday',
      photos: [
        ph('gallery-everyday-1', 'An everyday moment', '[Caption for this photo]'),
        ph('gallery-everyday-2', 'An everyday moment', '[Caption for this photo]'),
      ],
    },
    {
      name: 'Favourites',
      photos: [
        ph('gallery-favourites-1', 'A favourite photograph', '[Caption for this photo]'),
        ph('gallery-favourites-2', 'A favourite photograph', '[Caption for this photo]'),
      ],
    },
  ],
}

/* -------------------------------------------------------------------------- */
/* Section 6 — Twelve flip cards                                               */
/* -------------------------------------------------------------------------- */

export const reasons = {
  kicker: 'Twelve little reasons',
  title: 'Things that make Vaishnavi special',
  intro: 'Twelve cards, twelve reasons. Tap each one to turn it over.',
  /** front = the prompt shown first, back = the reason revealed. */
  cards: [
    { front: 'Her smile', back: '[Why her smile means so much]' },
    { front: 'Her laugh', back: '[What her laugh is like]' },
    { front: 'Her kindness', back: '[A time her kindness stood out]' },
    { front: 'Her strength', back: '[How she shows her strength]' },
    { front: 'Her style', back: '[What makes her style hers]' },
    { front: 'Her wisdom', back: '[Advice of hers you still remember]' },
    { front: 'Her humour', back: '[The kind of thing that makes her laugh]' },
    { front: 'Her care', back: '[How she looks after everyone]' },
    { front: 'Her dreams', back: '[A dream you know she will reach]' },
    { front: 'Her courage', back: '[A brave thing she has done]' },
    { front: 'Her warmth', back: '[How she makes people feel at home]' },
    { front: 'Simply her', back: '[The one thing no one else could ever be]' },
  ],
}

/* -------------------------------------------------------------------------- */
/* Section 7 — A little love from Mayur (kept small on purpose)                */
/* -------------------------------------------------------------------------- */

export const mayur = {
  kicker: 'From Mayur',
  title: 'A little love from Mayur',
  photo: ph('mayur-couple', 'Mayur and Vaishnavi together', 'Mayur & Vaishnavi'),
  moments: [
    { when: '[Date]', text: '[The day we met]' },
    { when: '[Date]', text: '[A memory that is ours]' },
    { when: '[Date]', text: '[The day we married / a special day]' },
  ],
  letter: {
    greeting: 'My dearest Vaishnavi,',
    paragraphs: [
      '[Write your letter here — what she means to you, what you admire in her.]',
      '[A memory you hold close, or a promise for the year ahead.]',
    ],
    signOff: 'Forever yours,',
    signature: 'Mayur',
  },
  shortMessage: '[A short romantic line, just for her]',
}

/* -------------------------------------------------------------------------- */
/* Section 8 — A little love from her siblings (one shared section)            */
/* -------------------------------------------------------------------------- */

export const siblings = {
  kicker: 'From Nakshatra & Prerna',
  title: 'A little love from her siblings',
  names: 'Nakshatra & Prerna',
  labels: {
    childhood: 'Growing up together',
    funny: 'The funny bits',
  },
  photos: [
    ph('siblings-1', 'Vaishnavi with Nakshatra and Prerna', '[Caption]'),
    ph('siblings-2', 'The three siblings as children', '[Caption]'),
    ph('siblings-3', 'A funny sibling moment', '[Caption]'),
  ],
  childhoodMemories: [
    '[A childhood memory the three of you share]',
    '[Another childhood memory]',
  ],
  funnyMoments: [
    '[A funny sibling moment]',
    '[An inside joke only the three of you get]',
  ],
  letter: {
    greeting: 'Dear Didi,', // change to whatever you call her
    paragraphs: ['[Your joint letter to her — a few warm lines from both of you.]'],
    signOff: 'Love always,',
    signature: 'Nakshatra & Prerna',
  },
  wish: '[A warm birthday wish from both of you]',
}

/* -------------------------------------------------------------------------- */
/* Section 9 — Messages from family and friends                                */
/* -------------------------------------------------------------------------- */

export const wishes = {
  kicker: 'From everyone who loves her',
  title: 'Messages from family and friends',
  intro: 'Wishes from the people who love her.',
  /** Add as many as you like. `photo` is optional — remove the line if there is none. */
  messages: [
    { name: '[Name]', relation: '[Relation, e.g. Mother]', message: '[Their birthday message]', photo: ph('wish-1', 'Photo of the person sending this wish') },
    { name: '[Name]', relation: '[Relation]', message: '[Their birthday message]' },
    { name: '[Name]', relation: '[Relation]', message: '[Their birthday message]', photo: ph('wish-2', 'Photo of the person sending this wish') },
    { name: '[Name]', relation: '[Relation]', message: '[Their birthday message]' },
    { name: '[Name]', relation: '[Relation]', message: '[Their birthday message]', photo: ph('wish-3', 'Photo of the person sending this wish') },
    { name: '[Name]', relation: '[Relation]', message: '[Their birthday message]' },
  ] as { name: string; relation: string; message: string; photo?: Photo }[],
}

/* -------------------------------------------------------------------------- */
/* Section 10 — The final surprise                                             */
/* -------------------------------------------------------------------------- */

export const finale = {
  kicker: 'The final surprise',
  title: 'One last thing…',
  prompt: 'There is a gift waiting for you. Tap it to open.',
  message:
    '[Your final emotional birthday message to Vaishnavi — what you hope this year brings her, and how much she is loved.]',
  photo: ph('final', 'A final favourite photograph of Vaishnavi', 'Final photograph'),
  signatureLead: 'With all our love,',
  signatures: ['Mayur', 'Nakshatra', 'Prerna'],
  closing: 'Happy Birthday, Vaishnavi. Keep smiling, keep shining and keep being you.',
  replay: 'Replay the experience',
}

/* -------------------------------------------------------------------------- */
/* Music — files live in public/assets/music/                                  */
/* -------------------------------------------------------------------------- */

export const music = {
  /** Played in order, then loops. Only one track ever plays at a time. */
  tracks: [
    {
      title: 'A Day Just for You',
      note: 'Original instrumental',
      src: 'assets/music/a-day-just-for-you.mp3',
    },
  ],
  /** 0 to 1 */
  startVolume: 0.6,
}
