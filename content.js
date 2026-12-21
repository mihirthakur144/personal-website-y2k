/*
  Everything you need to fill in is in this file.

  - Put pictures in the "images" folder and list them, for example "images/app-1.jpg".
  - A picture can be { src: "images/x.jpg", caption: "Words" } for a caption, and [a, b] puts pictures side by side.
  - Picture 1 goes after paragraph 1, picture 2 after paragraph 2, and so on. Write null for no picture
    after that paragraph. Pictures past the last paragraph go at the end.
  - Videos work too: put an .mp4 in "images" and list it the same way.
    Keep each one well under 100 MB, which is the most GitHub accepts.
  - Put your CV in the "files" folder and set cv to its path.
  - link is a full address starting with https://. Leave "" if there is none yet.
  - To put a link inside a sentence, write [the words](https://the-address.com).
  - logo is a picture shown beside the title instead of the menu icon. Leave it out to use the icon.
  - moreLinks adds more links beside the main one: [["Words", "https://..."], ...].
  - note is a short line in italics at the very bottom of the page.
  - year shows in brackets after the name in the menu.
  - role is the bold line under the title. Leave it out if you don't need it.
  - { group: "Name", items: [ ... ] } puts several projects under their own heading in the menu.
  - Copy a whole { ... }, block to add another project or recommendation.
*/
const SITE = {
  name: "Mihir Thakur",
  cv: "files/Mihir_Thakur_CV.pdf",

  // "tea" sits reading with tea and music. "walking" is the first avatar, who wanders around.
  avatar: "tea",

  // Music player above the avatar, off for now. To turn it on, use
  // { title: "Song", artist: "Artist", youtube: "https://www.youtube.com/watch?v=..." }
  song: null,

  home: {
    label: "Home",
    icon: "house",
    title: "Hi, I'm Mihir",
    text: [
      "I'm a software engineer working where technology meets social impact. For technical details, see [my CV](https://mihirthakur144.github.io/personal-website-y2k/files/Mihir_Thakur_CV.pdf).",
      "I work on technology and operations at [Aapka Mohalla](https://aapkamohalla.com) ([@aapka.mohalla](https://www.instagram.com/aapka.mohalla/)), where we're creating a unified civic dataset for Indian cities and combining it with in-person engagement to address local issues. I also consult for [End Ultrapoverty](https://endultrapoverty.org), a global network of NGOs working on socio-economic inclusion.",
      "From 2022 to 2026 I was a software engineer at [Amazon Web Services](https://aws.amazon.com), working on its cloud file storage. There I worked on everything from the lowest layers of the storage system to issues customers faced directly, which taught me to balance performance with what customers actually need.",
      "You can reach me at [thakurmihir14@gmail.com](mailto:thakurmihir14@gmail.com) or [mihirthakur@aapkamohalla.com](mailto:mihirthakur@aapkamohalla.com)."
    ],
    images: [null, null, "images/mihir-waterfall.jpg"]
  },

  menu: [
    {
      label: "Professional experience",
      icon: "globe",
      items: [
        {
          title: "Aapka Mohalla",
          year: "2026",
          logo: "assets/aapka-mohalla.png",
          role: "Technology and operations, August 2026 to now",
          text: [
            "At Aapka Mohalla, we're working on two connected problems: access to civic information, and civic engagement. Our approach has two parts. The first is technology that makes public information, like budgets for parks and maternity wards, easy to find and understand at the local level. The second is building community in person, through social media outreach and events, so residents can report local issues.",
            "Our community is based in Mumbai for now, where I help organize events. I manage the data engineers behind our civic data for nine cities, and collected Bangalore's data myself. I also helped design the experience that makes this huge amount of data easy to understand.",
            "Since August, we've organized two ward walks and two civic picnics, with up to 30 people at each. We've had more than 200 volunteer requests to help start Aapka Mohalla communities in other cities, our Instagram has grown from 1,000 to over 9,000 followers, and we've been featured in [mid-day](https://www.mid-day.com/sunday-mid-day/article/taking-back-the-power-use-aapka-mohalla-and-legal-atlas-to-help-you-simplify-governance-23646168) and [LocalSamosa](https://www.localsamosa.com/people-culture/citizens-are-turning-data-verification-into-accountability-12515272). All of this shows a clear interest in what we're building. Our next goal is to find an efficient way to expand."
          ],
          link: "https://aapkamohalla.com",
          linkText: "Visit Aapka Mohalla",
          moreLinks: [["Instagram", "https://www.instagram.com/aapka.mohalla/"]],
          images: [
            [{ src: "images/ward-map.jpg", caption: "Ward map for a Mumbai ward" }, { src: "images/ward-budget.jpg", caption: "Ward budget breakdown" }],
            null,
            { src: "images/civic-picnic.jpg", caption: "Civic picnic, December 2026" }
          ]
        },
        {
          group: "Independent consultant",
          items: [
            {
              title: "End Ultrapoverty",
              year: "2026",
              logo: "assets/end-ultrapoverty.png",
              role: "Independent consultant, July 2026 to now",
              text: [
                "End Ultrapoverty is a global network of NGOs working to end ultra-poverty and advance socio-economic inclusion through a combination of coaching and microfinance. Its goal is to strengthen collaboration across the network by sharing knowledge and creating working groups that tackle common problems.",
                "I advise an AI initiative that organizes lectures, workshops and shared projects among more than 20 member organizations, such as BRAC, IPA and Village Enterprise. I led the proposal for an AI-enabled resource library for members and presented it to the leadership.",
                "To get to know the coaching ecosystem, I reviewed research and case studies on coaching and socio-economic inclusion to find people using AI and other tools in new ways in the field, and shortlisted speakers for the workshops."
              ],
              link: "https://endultrapoverty.org",
              linkText: "Visit End Ultrapoverty",
              images: []
            },
            {
              title: "Litigation law firm",
              year: "2026",
              role: "Independent consultant, January to August 2026",
              text: [
                "I helped a boutique litigation firm shape its idea for an AI assistant into a research tool built around each of its cases.",
                "Every case had its own workspace, bringing together the firm's case files, current statutes and case law, meeting notes, and AI tools for drafting and reviewing documents. Behind the scenes, a retrieval tool searched the firm's own files and public case law from CourtListener, and brought the most relevant material to the top."
              ],
              note: "{The firm's name is withheld under the terms of a confidentiality agreement.}",
              link: "",
              linkText: "",
              images: [null, { src: "images/legal-demo.jpg", caption: "Demo for the litigation firm, February 2026" }]
            },
            {
              title: "HK Realty",
              year: "2025",
              role: "Independent consultant, April to December 2025",
              text: [
                "This was my first time as an independent consultant. I was looking to work closer to the people my work affected, and it started as a conversation with a friend, which turned into a consulting project with the real estate firm where he worked.",
                "I turned that conversation into AI search workflows that research property listings across eight county portals in Georgia, USA. They help the team shortlist properties and look up key details, like building permits and the distance to commercial spaces.",
                "I took it from that first conversation to a working system, and over the next six months it helped the firm find and close 23 deals."
              ],
              link: "",
              linkText: "",
              images: [null, { src: "images/property-map.jpg", caption: "Shortlisted properties in Jackson County, Georgia, September 2026" }]
            },
          ]
        },
        {
          title: "Amazon Web Services",
          year: "2026",
          logo: "assets/aws.png",
          logoHeight: 38,
          role: "Software development engineer, September 2022 to April 2026",
          text: [
            "In 2022 I joined Amazon Web Services to work on Elastic File System (EFS), the cloud file storage that companies like Apple and Google run on.",
            "I started out as a low-level C++ engineer. I owned a recovery mechanism that protects customers' data, and worked on a caching redesign that made storage seven times faster. After a year on EFS, I started a reading group to help new hires understand EFS architecture as a whole.",
            "Over time, I moved closer to the customer. First I joined the EFS connectivity team, where I helped integrate EFS with different customer setups built on EC2, Kubernetes and more. Later I moved to FSx for OpenZFS, where I helped build a tool for analyzing packet captures that cut the time to solve network issues to a third. By the end of my time at Amazon, I was planning the global release of a new FSx launch across 10 regions."
          ],
          link: "https://aws.amazon.com/efs/",
          linkText: "About Amazon EFS",
          moreLinks: [["About Amazon FSx for OpenZFS", "https://aws.amazon.com/fsx/openzfs/"]],
          images: [{ src: "images/joining-amazon.jpg", caption: "Joining Amazon, 2022" }, null, { src: "images/aws-team.jpg", caption: "With the team, 2025" }]
        }
      ]
    },
    {
      label: "Research",
      icon: "mouse",
      items: [
        {
          title: "Smart mouse cage",
          year: "2022",
          role: "Lab technician, Padilla Lab, UMass Amherst, September 2021 to May 2022",
          text: [
            "While at UMass Amherst, I worked as a lab technician in the Padilla Lab, which studies circadian rhythm and postpartum depression in mice. The idea was to build an open-source alternative to the commercial cages that track how mice behave.",
            "I started with the sensors, testing capacitive sensors wired to Arduinos and Raspberry Pis on my desk, then built them into prototype cages.",
            "I tested the finished cage against the commercial one with several batches of mice, and both gave similar readings for the mice's daytime rest and nighttime activity. I also built an online live status dashboard that cut the time lost to equipment failures, saving the lab wasted time and money."
          ],
          link: "",
          linkText: "",
          images: [null, null, null, [{ src: "images/sensor-test.jpg", caption: "Sensor test, January 2022" }, { src: "images/prototype-cage.jpg", caption: "Prototype cage test, February 2022" }]]
        }
      ]
    },
    {
      label: "Music recs",
      icon: "disc",
      // A button in the top bar instead of the menu. Delete this line to move it back into the menu,
      // or write hidden: true to hide it completely.
      inBar: true,
      items: [
        {
          title: "International",
          text: [
            "[Highlife 2025](https://open.spotify.com/playlist/2t3MafGnwgWHF1V5G9MIAt), 20 songs",
            "[Chutney/Soca 2025](https://open.spotify.com/playlist/3rt7SCxqUe7N4AaJebFQC6), 20 songs",
            "[Sa’idi 2025](https://open.spotify.com/playlist/6eyqwHvWpKCHTiIGRO8ys3), 15 songs",
            "[Bossa Nova](https://open.spotify.com/playlist/1mZNVlH5QUXGTGAvnBtCDx), 15 songs",
            "[Mali Blues](https://open.spotify.com/playlist/6sjiIyRdIMh13gbgHaTQuJ), 8 songs",
            "[Punta (Honduras)](https://open.spotify.com/playlist/31Si8jNJfXPhaO76f52vSC), 8 songs"
          ],
          images: []
        },
        {
          title: "Jazz and blues",
          text: [
            "[Winter of 2026 (Jazz)](https://open.spotify.com/playlist/7apINAO0Te04W9hCBscCwP), 25 songs",
            "[Baby Blues 2025](https://open.spotify.com/playlist/54IBCbuVebNhMnQpg5G5Ar), 22 songs",
            "[jazz jams 2024](https://open.spotify.com/playlist/1nLzXxwNPiyIMlv7BwKkmh), 14 songs",
            "[Blues 2023](https://open.spotify.com/playlist/4oCw9XUcVg1uqAD5Hkvc8b), 33 songs",
            "[Jazziz 2023](https://open.spotify.com/playlist/3gue8mHiv2XrVXuHZyebmS), 12 songs",
            "[Bow Bridge in central park (jazz)](https://open.spotify.com/playlist/4K6idbB7kzyI0OlYDajb0C), 16 songs"
          ],
          images: []
        },
        {
          title: "Hip hop",
          text: [
            "[Hip hop 2026](https://open.spotify.com/playlist/1CJ5Kf4G42h6PxFkhWjfQm), 36 songs",
            "[Rap 2025](https://open.spotify.com/playlist/6GNDkW3JKjrdLdxQeSzOoZ), 35 songs",
            "[Rip Rap 2024](https://open.spotify.com/playlist/1hZ2aYzlPuP7F6KaICkILV), 54 songs",
            "[NYC Rap](https://open.spotify.com/playlist/66IKkE72hmRpYlxsBNMEjf), 17 songs"
          ],
          images: []
        },
        {
          title: "Desi",
          text: [
            "[Char dham bhajan 2026](https://open.spotify.com/playlist/4phz51o75rqu4rwkzsW9yF), 12 songs",
            "[Punjabi/Haryanvi 2025](https://open.spotify.com/playlist/5qNPR7e7QOCAynwbgXNU9z), 12 songs",
            "[Indore-Dewas bus ride 2025](https://open.spotify.com/playlist/1lkOczcVMwR5ddW8TEi7Ws), 10 songs",
            "[Hindi 2024](https://open.spotify.com/playlist/4HUcLCOFhWbAgbq2bmfbkb), 15 songs",
            "[Hindi 2023](https://open.spotify.com/playlist/0YmxYBScZQBljqGBL4JSXY), 20 songs",
            "[Oldie Hindi 2022](https://open.spotify.com/playlist/6tubyXn7KxCVBTki8MI5ZW), 48 songs",
            "[Lokgeet](https://open.spotify.com/playlist/4sM0SRvATfr1hbIdTyJTU0), 18 songs",
            "[Bhajan](https://open.spotify.com/playlist/0P1Q4YDmcDKfNoXaIXFTUM), 14 songs"
          ],
          images: []
        }
      ]
    }
  ]
};
