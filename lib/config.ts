// Edit everything personal about the website in this one file.

export const HER_NAME = 'Sudu'
export const OPENING_GREETING = 'Hey, My baby girl... ❤️'
export const HERO_SUBTITLE_NAME = 'My Baby'
export const YOUR_NAME = 'Duli'
export const BIRTHDAY_DATE = '2002-11-28'
export const BIRTHDAY_DISPLAY = '28 November'

export const MUSIC_SRC = '/music/our-song.mp3'
export const YOUTUBE_VIDEO_ID = 'cK9h5PVzRpk'
export const MUSIC_URL = 'https://music.youtube.com/watch?v=cK9h5PVzRpk'
export const MUSIC_TITLE = 'Guzarish'
export const MUSIC_CREDITS = 'Javed Ali, A.R. Rahman & Prasoon Joshi • Ghajini (2008)'
export const HERO_IMAGE = '/images/photo-06.jpg'
export const OPENING_IMAGE = '/images/opening-card.png'

export const BOOK_PHOTOS = [
  {
    src: '/images/book-01.jpg',
    caption: 'My whole heart in one look',
    alt: `${HER_NAME} smiling sweetly with her cheek resting in ${YOUR_NAME}'s hand`,
  },
  {
    src: '/images/book-02.jpg',
    caption: 'My cutest little baby girl',
    alt: `${HER_NAME} hugging a cute Stitch plushie`,
  },
  {
    src: '/images/book-03.jpg',
    caption: 'Every moment with you',
    alt: `${HER_NAME} and ${YOUR_NAME} holding a bouquet of red roses together`,
  },
  {
    src: '/images/book-04.jpg',
    caption: 'Safe right beside me',
    alt: `${HER_NAME} resting her head on ${YOUR_NAME}'s shoulder in the car`,
  },
]

export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
}

// Exactly 14 photos. Replace each caption with your real memory.
export const PHOTOS: Photo[] = [
  { src: '/images/photo-01.jpg', width: 1200, height: 1600, alt: `${HER_NAME} sitting on a sunny rooftop with her eyes closed`, caption: 'Soaking in the golden sun—so peaceful, so effortlessly radiant. ✨' },
  { src: '/images/photo-02.jpg', width: 1920, height: 2560, alt: `${HER_NAME} standing in the golden sunlight among the trees`, caption: 'Even the sunlight looks softer when it lands on you. ☀️' },
  { src: '/images/photo-03.jpg', width: 1920, height: 2560, alt: `${HER_NAME} smiling softly on the wooden stairs`, caption: 'That soft little smile that steals my heart every time. ❤️' },
  { src: '/images/photo-04.jpg', width: 1920, height: 2560, alt: `${HER_NAME} looking down, sitting on the stairs`, caption: 'A quiet, candid moment I never want to forget. 💕' },
  { src: '/images/photo-05.jpg', width: 1920, height: 2560, alt: `${HER_NAME} hugging ${YOUR_NAME} from behind in a doorway`, caption: 'My favourite place in the entire world—right in your arms. 🤍' },
  { src: '/images/photo-06.jpg', width: 1920, height: 2560, alt: `Portrait of ${HER_NAME} in a black top among green leaves`, caption: 'So effortlessly stunning it still takes my breath away. ✨' },
  { src: '/images/photo-07.jpg', width: 1920, height: 2560, alt: `${HER_NAME} leaning against a wooden glass door`, caption: 'Waiting by the doorway, making even a simple day unforgettable. ❤️' },
  { src: '/images/photo-08.jpg', width: 1828, height: 2560, alt: `${HER_NAME} sitting by the edge of a pool`, caption: 'Golden afternoon by the water—pure calm and beauty. 💙' },
  { src: '/images/photo-09.jpg', width: 1200, height: 1600, alt: `${HER_NAME} in sunglasses posing beside a white car`, caption: 'Too cool, too gorgeous, and completely mine to adore. 💖' },
  { src: '/images/photo-10.jpg', width: 1200, height: 1600, alt: `A close selfie of ${HER_NAME} and ${YOUR_NAME} smiling together`, caption: 'Two happy hearts and my favourite smile right beside me. ❤️' },
  { src: '/images/photo-11.jpg', width: 1200, height: 1600, alt: `${HER_NAME} lowering her sunglasses in a pink top`, caption: 'One peek over those glasses and I fell all over again. 💕' },
  { src: '/images/photo-12.jpg', width: 960, height: 1280, alt: `${HER_NAME} sipping a drink on a green booth seat`, caption: 'My cutest little date—even sipping a drink is adorable. 🥰' },
  { src: '/images/photo-13.jpg', width: 720, height: 1280, alt: `${HER_NAME} resting her head on ${YOUR_NAME}'s shoulder in the car`, caption: 'Car rides feel like home with your head on my shoulder. 🤍' },
  { src: '/images/photo-14.jpg', width: 720, height: 1280, alt: `${HER_NAME} in a yellow top beside wooden shutters`, caption: 'Glowing in yellow with a little flower—sunshine in human form. 🌼' },
]

export const LOVE_NOTES: string[] = [
  `${HER_NAME}, before you, I didn't know a single voice could feel like home—or that one smile could quiet every storm inside me.`,
  'On the days when life feels heavy, just thinking of you softens everything. You are my peace, my warmth, and my safest place.',
  "I fell in love with the little things you don't even notice—the way your eyes light up, your gentle heart, and how effortlessly you make life worth celebrating.",
  'If you could see yourself through my eyes for just one second, you would never doubt how extraordinary, deeply loved, and irreplaceable you are.',
  "You don't ever have to be strong all by yourself. Whenever the world gets loud or unkind, my arms and my heart will always be yours to lean on.",
  "Thank you for every laugh we've shared, every late-night talk, and every quiet moment that turned an ordinary day into a memory I'll treasure forever.",
  "I don't just love you on the easy, sunny days—I choose you in the quiet moments, the messy days, and every chapter that still waits for us.",
  'Knowing you is the greatest gift life has ever handed me. Out of billions of souls in this world, my heart is endlessly grateful it found yours.',
  'May this new year of your life wrap you in the same kindness, joy, and gentle love that you give to everyone around you—especially to me.',
  'Today, tomorrow, and long after the candles fade, I will still be right here—loving you deeper, cheering for your dreams, and falling for you all over again. ❤️',
]

// Each string is one paragraph of the letter.
export const LOVE_LETTER = {
  greeting: `My Dearest ${HER_NAME},`,
  paragraphs: [
    'Happy Birthday, my beautiful girl. ❤️',
    "Today the whole world feels a little softer and brighter to me, because today is the day the universe gave me you. Out of all the billions of people and all the endless paths a life can take, somehow mine crossed with yours—and nothing inside my heart has ever been the same since.",
    "I honestly don't think any language has enough words to hold everything I feel for you. Sometimes I look at you and feel this quiet, overwhelming rush of gratitude that you are real, that you are here, and that I get to love you. So even though words will always fall short, today I want to pour my whole heart onto this page for you.",
    'Before you walked into my life, I never understood how one person could become both a heartbeat and a resting place. With you, even silence feels warm. Even an ordinary Tuesday feels like something worth remembering. You turned my everyday routine into a life I actually look forward to waking up to.',
    "You have a magic you don't even realize you carry. It is in the way your eyes light up when you talk about something you love, the softness in your voice when you are tired, the sound of your laugh when it catches you off guard, and all the little habits that make you unmistakably, wonderfully YOU.",
    "I want you to know something important, especially on the days when you are too hard on yourself: you never have to be perfect to be deeply, completely loved by me. You never have to shrink yourself, hide your tears, or pretend to be okay when your heart feels heavy. I fell in love with all of you—your brightest smiles and your quietest storms.",
    "There are moments when I wish I could lend you my eyes for just five minutes, just so you could finally see the person I see. You would see how rare your kindness is, how strong you have been through things nobody else knew about, and how effortlessly beautiful you are—inside and out.",
    "I know life doesn't always treat gentle hearts gently. Whenever the world feels too loud, too exhausting, or unfair, please remember you never have to carry any of it alone anymore. My shoulder is always yours to rest on, my hand is always yours to hold, and my heart will always be the safest place you can run to.",
    'I may not always know the prettiest way to say what I am feeling. Sometimes I get quiet, or I stumble over my words when my heart is too full. But please never doubt for a single second how deeply you matter to me. In the middle of busy days, in the quiet before I fall asleep, and in every prayer I whisper—you are always there.',
    'Thank you for every memory we have built together, for every inside joke only the two of us understand, for every photo, every late-night conversation, and every gentle moment where your presence healed parts of me I never even spoke out loud.',
    "Thank you for staying patient with me, for caring the way you do, and for letting me see the real you. Loving you hasn't just made me happier—it has made me softer, stronger, and determined to become a better man every single day.",
    `As a brand-new year of your life opens before you, my biggest wish for you, ${HER_NAME}, is pure peace and unshakeable joy. I hope this year brings answered prayers you kept secret in your heart, mornings that feel gentle, dreams that finally bloom into reality, and countless reasons to smile until your cheeks hurt.`,
    'I want to be right there beside you for all of it—cheering the loudest when you win, holding you closest when things feel uncertain, wiping away every tear that ever dares to fall, and laughing with you until our hair turns grey.',
    'And please keep this promise tucked safely in your heart: you are loved—not only today because there are candles and wishes and celebration, but on the sleepy mornings, on the stressful afternoons, and on every ordinary day when nobody else is watching.',
    `If I had to live a hundred lifetimes and search through every crowd from the beginning, I would still find my way back to you, ${HER_NAME}, and I would still choose you every single time without a moment of hesitation.`,
    `Happy Birthday once again, my sweetest ${HER_NAME}. May this year wrap you in half as much love, beauty, and magic as you bring into my world every single day.`,
  ],
  signOff: ['With every beat of my heart,', 'Always and forever yours,', `${YOUR_NAME} ❤️`],
  closing: `Every word is a piece of my heart, written just for you, ${HER_NAME}. ❤️`,
}

export type TimelineMemory = { title: string; description: string }

export const TIMELINE: TimelineMemory[] = [
  { title: 'The day our paths crossed', description: 'Write about the day you first met here.' },
  { title: 'A moment that made me smile', description: 'Write about a moment that made you smile here.' },
  { title: 'A memory I will never forget', description: 'Write about your unforgettable memory here.' },
  { title: `One of my favourite moments with ${HER_NAME}`, description: 'Write about one of your favourite moments together here.' },
  { title: 'More beautiful memories waiting to be made', description: 'Every tomorrow with you is a new page of our story.' },
]

export const REASONS: string[] = [
  'Your smile makes my day.',
  'Your presence makes life brighter.',
  'You make ordinary moments special.',
  'I love the way you are.',
  'You inspire me to become better.',
  'You make me grateful for the little things.',
  'You are my favourite person to share my thoughts with.',
  'You make my world a little more beautiful.',
]

export const FINAL_MESSAGE = {
  lines: [
    `Happy Birthday, my beautiful ${HER_NAME}!`,
    'I hope this little website reminds you how incredibly special you are to me.',
    'You deserve every beautiful thing life has to offer.',
    'Keep smiling, keep dreaming, and never forget how much you are loved.',
  ],
  love: `I LOVE YOU, ${HER_NAME.toUpperCase()}. ❤️`,
  signOff: ['With endless love,', `${YOUR_NAME}.`],
  footer: 'Made with endless love, just for you.',
}
