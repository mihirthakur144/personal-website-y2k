/*
  Everything you need to fill in is in this file.

  - Put pictures in the "images" folder and list them, for example "images/app-1.jpg".
    Leave "" to keep a placeholder box.
  - Videos work too: put an .mp4 in "images" and list it the same way.
    Keep each one well under 100 MB, which is the most GitHub accepts.
  - Put your CV in the "files" folder and set cv to its path.
  - link is a full address starting with https://. Leave "" if there is none yet.
  - Copy a whole { ... }, block to add another project or recommendation.
*/
const SITE = {
  name: "Mihir Thakur",
  cv: "files/Mihir_Thakur_CV.pdf",

  // "tea" sits reading with tea and music. "walking" is the first avatar, who wanders around.
  avatar: "walking",

  // Music player above the avatar, off for now. To turn it on, use
  // { title: "Song", artist: "Artist", youtube: "https://www.youtube.com/watch?v=..." }
  song: null,

  home: {
    label: "Home",
    icon: "house",
    title: "Hi, I'm Mihir",
    text: [
      "I'm a software engineer. Right now I'm using data and AI for civic and socio-economic inclusion work.",
      "I work on technology and operations at Aapka Mohalla, where my team collects reliable data on public facilities in five Indian cities. I also consult for End Ultrapoverty, a global network of NGOs working on socio-economic inclusion.",
      "From 2022 to 2026 I was a software engineer at Amazon Web Services, working on its cloud file storage. I owned a recovery system that protects data for over 10,000 customers, from design to global rollout. I also worked on a caching redesign that made storage seven times faster, up to 2 million requests per second, and planned an Amazon FSx launch in over 10 regions."
    ],
    images: ["", "", "", ""]
  },

  menu: [
    {
      label: "Tech",
      icon: "globe",
      items: [
        {
          title: "[Project 1]",
          text: [
            "[Say what you built and who it is for, in one or two sentences.]",
            "[How it works, what you used, and the part you are proud of.]",
            "[What went wrong, and what you would do next.]"
          ],
          link: "",
          linkText: "[Link to the project]",
          images: ["", "", ""]
        },
        {
          title: "[Project 2]",
          text: [
            "[Say what you built and who it is for, in one or two sentences.]",
            "[How it works, what you used, and the part you are proud of.]",
            "[What went wrong, and what you would do next.]"
          ],
          link: "",
          linkText: "[Link to the project]",
          images: ["", "", ""]
        },
        {
          title: "[Project 3]",
          text: [
            "[Say what you built and who it is for, in one or two sentences.]",
            "[How it works, what you used, and the part you are proud of.]",
            "[What went wrong, and what you would do next.]"
          ],
          link: "",
          linkText: "[Link to the project]",
          images: ["", "", ""]
        }
      ]
    },
    {
      label: "Music recs",
      icon: "disc",
      items: [
        {
          title: "[Album or song 1]",
          text: [
            "[Artist and year.]",
            "[Why you recommend it, in your own words.]",
            "[The best track to start with, and when to play it.]"
          ],
          link: "",
          linkText: "[Link to listen]",
          images: ["", "", ""]
        },
        {
          title: "[Album or song 2]",
          text: [
            "[Artist and year.]",
            "[Why you recommend it, in your own words.]",
            "[The best track to start with, and when to play it.]"
          ],
          link: "",
          linkText: "[Link to listen]",
          images: ["", "", ""]
        },
        {
          title: "[Album or song 3]",
          text: [
            "[Artist and year.]",
            "[Why you recommend it, in your own words.]",
            "[The best track to start with, and when to play it.]"
          ],
          link: "",
          linkText: "[Link to listen]",
          images: ["", "", ""]
        }
      ]
    }
  ]
};
