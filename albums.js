/* CD COLLECTION — edit this file to add your own music and artwork.
 * The order below is the initial order of the 12 wall mounts.
 * id: unique, stable identifier (no spaces).
 * title: the name displayed when the CD is picked up.
 * subtitle: internal description; not displayed on the wall.
 * cover: relative path to a square image, cropped into a circle by CSS.
 * tracks: add multiple { title, src } objects for a multi-track CD.
 * secretConfetti: true launches confetti when the last track finishes.
 * Keep all file names and paths case-sensitive for GitHub Pages.
 */
window.ALBUMS = [

  // CD 01 — Believe
  {
    id: "cher_believe",
    title: "Cher - Believe",
    subtitle: "01 / cher - believe",
    cover: "assets/covers/cher-believe.svg",
    tracks: [
      {
        title: "Mom, I'm a Rich Man",
        src: "assets/audio/cher_believe.mp3"
      },
    ]
  },

  // CD 02 — Lights
  {
    id: "bts_lights",
    title: "BTS - Lights",
    subtitle: "02 / bts - lights",
    cover: "assets/covers/bts_lights.svg",
    tracks: [
      {
        title: "Last BTS song as of 8/2019",
        src: "assets/audio/bts_lights.mp3"
      },
    ]
  },

  // CD 03 — Spiderman
  {
    id: "spiderman_aintnolove",
    title: "Aint No Love (Uncle Aaron's Song)",
    subtitle: "03 / Aint No Love",
    cover: "assets/covers/spiderman_aintnolove.svg",
    tracks: [
      {
        title: "Waiting for the 3rd part!!!",
        src: "assets/audio/spiderman_aintnolove.mp3"
      },
    ]
  },

  // CD 04 — Usher
  {
    id: "usher_ugotitbad",
    title: "Usher - U got it Bad",
    subtitle: "04 / U got it Bad",
    cover: "assets/covers/usher_yougotitbad.svg",
    tracks: [
      {
        title: "#1 song on 13/12/2001",
        src: "assets/audio/usher_yougotitbad.mp3"
      },
    ]
  },

  // CD 05 — Mao Sidibé - Amina yé
  {
    id: "maosidibe_aminaye",
    title: "Mao Sidibé - Amina yé ",
    subtitle: "05 / Amina yé",
    cover: "assets/covers/amina1.svg",
    tracks: [
      {
        title: "About Amina, 7/2026 released",
        src: "assets/audio/amina1.mp3"
      },
    ]
  },

  // CD 06 — Bombay Dub Orchestra - Amina
  {
    id: "amina2",
    title: "Bombay Dub Orchestra - Amina",
    subtitle: "06 / Amina",
    cover: "assets/covers/amina2.svg",
    tracks: [
      {
        title: "Instrumental music, 2008",
        src: "assets/audio/amina2.mp3"
      },
    ]
  },

  // CD 07 — Put your records on
  {
    id: "corinnebaileyrae_putyourrecordson",
    title: "Corinne Bailey Rae - Put Your Records On",
    subtitle: "07 / Put Your Records On",
    cover: "assets/covers/putyourrecordson.svg",
    tracks: [
      {
        title: "You're gonna find yourself",
        src: "assets/audio/putyourrecordson.mp3"
      },
    ]
  },

  // CD 08 — Pocket of Sunshine
  {
    id: "natashabedingfield_pocketofsunshine",
    title: "Natasha Bedingfield - Pocket of Sunshine",
    subtitle: "08 / Pocket of Sunshine",
    cover: "assets/covers/pocketofsunshine.png",
    tracks: [
      {
        title: "I got ♡ & it's all mine",
        src: "assets/audio/pocketofsunshine.mp3"
      },
    ]
  },

  // CD 09 — Suddenly I see
  {
    id: "kttunstall_suddenlyisee",
    title: "KT Tunstall - Suddenly I See",
    subtitle: "09 / Suddenly I see",
    cover: "assets/covers/suddenlyisee.svg",
    tracks: [
      {
        title: "Silver pool of light",
        src: "assets/audio/suddenlyisee.mp3"
      },
    ]
  },

  // CD 10 — Если в сердце живет любовь
  {
    id: "юлиясавичева_есливсердцеживетлюбовь",
    title: "Юлия Савичева - Если в сердце живет любовь",
    subtitle: "10 / Если в сердце живет любовь",
    cover: "assets/covers/оставайсятакойкакесть.jpg",
    tracks: [
      {
        title: "Оставайся сама собой",
        src: "assets/audio/есливсердцеживетлюбовь.mp3"
      },
    ]
  },

  // CD 11 — Good Life
  {
    id: "onerepublic_goodlife",
    title: "One Republic - Good Life",
    subtitle: "11 / Good Life",
    cover: "assets/covers/goodlife.jpg",
    tracks: [
      {
        title: "Young enough to say",
        src: "assets/audio/goodlife.mp3"
      },
    ]
  },

  // CD 12 — Secret CD
  {
    id: "secret-wishes",
    title: "Кринжа в студию",
    subtitle: "12 / spoken birthday wishes",
    cover: "assets/covers/secretcd.jpg",
    secretConfetti: true,
    tracks: [
      {
        title: "Сборная солянка, йоу!",
        src: "assets/audio/secretcd.mp3"
      },
    ]
  },
];
