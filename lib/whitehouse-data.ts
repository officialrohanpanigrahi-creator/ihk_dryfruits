export interface WhMenuItem {
  id: string;
  label: string;
  href: string;
  children: WhMenuItem[];
}

export interface WhQuickLink {
  label: string;
  href: string;
}

export interface WhFeaturedCard {
  menuId: string;
  index: number;
  title: string;
  href: string;
  localSrc: string;
}

export interface WhAccordionItem {
  id: string;
  title: string;
  href: string;
  videoSrc: string;
}

export interface WhSocialLink {
  id: string;
  label: string;
  href: string;
  viewBox: string;
  paths: string[];
}

export interface WhFooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

export const WH_STATEMENT_PARAGRAPHS: string[] = [
  "Under President Donald Trump’s second administration, the United States has surged into a new era of prosperity, marked by record-setting economic growth and trillions in new private-sector investments fueled by tax reforms, deregulation, and a renewed focus on American innovation.",
  "The nation has solidified its position as the global leader in super intelligence, with record-setting capital expenditures driving productivity and technological advancement.",
  "At home, decisive policies have secured the southern border, reducing illegal entries to historic lows unseen in decades and restoring national sovereignty, while energy dominance and cost-cutting measures have significantly improved affordability for families.",
  "Abroad, a doctrine of peace through strength has secured alliances, ended eight wars, and positioned America as an indispensable force for global stability. As these achievements compound, we have unmistakably entered a Golden Age of American greatness, promising even greater opportunity and security ahead.",
];

export const WH_FOOTER_COLUMNS: WhFooterColumn[] = [
  {
    heading: "About",
    links: [
      { label: "About The White House", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Internships", href: "#" },
      { label: "Stay Informed", href: "#", external: true },
      { label: "Privacy Policy", href: "#" },
    ],
  },
  {
    heading: "Media",
    links: [
      { label: "News", href: "#" },
      { label: "Gallery", href: "/gallery" },
      { label: "Video Library", href: "#" },
      { label: "Media Offenders", href: "#" },
      { label: "White House Wire", href: "#" },
    ],
  },
  {
    heading: "Initiatives",
    links: [
      { label: "Freedom 250", href: "#", external: true },
      { label: "Investments", href: "#" },
      { label: "Working Families Tax Cuts", href: "#" },
      { label: "SI.gov", href: "#", external: true },
      { label: "DOGE", href: "#" },
    ],
  },
];

export const WH_ACCORDION_ITEMS: WhAccordionItem[] = [
  {
    id: "border",
    title: "secure the border",
    href: "#",
    videoSrc: "/wh/accordion/acc-0.mp4",
  },
  {
    id: "economy",
    title: "grow the economy",
    href: "#",
    videoSrc: "/wh/accordion/acc-1.mp4",
  },
  {
    id: "security",
    title: "Strengthen national security",
    href: "#",
    videoSrc: "/wh/accordion/acc-2.mp4",
  },
  {
    id: "energy",
    title: "unleash american energy",
    href: "#",
    videoSrc: "/wh/accordion/acc-3.mp4",
  },
  {
    id: "maha",
    title: "make america healthy again",
    href: "#",
    videoSrc: "/wh/accordion/acc-4.mp4",
  },
];

export const WH_SOCIAL_LINKS: WhSocialLink[] = [
  {
    id: "x",
    label: "X",
    href: "https://x.com/whitehouse",
    viewBox: "0 0 24 24",
    paths: [
      "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
    ],
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/whitehouse/",
    viewBox: "0 0 24 24",
    paths: [
      "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    ],
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@WhiteHouse",
    viewBox: "0 0 32 32",
    paths: [
      "M16.708 0.027c1.745-0.027 3.48-0.011 5.213-0.027 0.105 2.041 0.839 4.12 2.333 5.563 1.491 1.479 3.6 2.156 5.652 2.385v5.369c-1.923-0.063-3.855-0.463-5.6-1.291-0.76-0.344-1.468-0.787-2.161-1.24-0.009 3.896 0.016 7.787-0.025 11.667-0.104 1.864-0.719 3.719-1.803 5.255-1.744 2.557-4.771 4.224-7.88 4.276-1.907 0.109-3.812-0.411-5.437-1.369-2.693-1.588-4.588-4.495-4.864-7.615-0.032-0.667-0.043-1.333-0.016-1.984 0.24-2.537 1.495-4.964 3.443-6.615 2.208-1.923 5.301-2.839 8.197-2.297 0.027 1.975-0.052 3.948-0.052 5.923-1.323-0.428-2.869-0.308-4.025 0.495-0.844 0.547-1.485 1.385-1.819 2.333-0.276 0.676-0.197 1.427-0.181 2.145 0.317 2.188 2.421 4.027 4.667 3.828 1.489-0.016 2.916-0.88 3.692-2.145 0.251-0.443 0.532-0.896 0.547-1.417 0.131-2.385 0.079-4.76 0.095-7.145 0.011-5.375-0.016-10.735 0.025-16.093z",
    ],
  },
  {
    id: "truth-social",
    label: "Truth Social",
    href: "https://truthsocial.com/@WhiteHouse",
    viewBox: "0 0 24 24",
    paths: [
      "M24,7.3V1.8h-15.2v20.3h6.6V7.3h8.7Z",
      "M0,1.8h6.3v5.5H0V1.8Z",
      "M17.7,16.7h6.3v5.5h-6.3v-5.5Z",
    ],
  },
  {
    id: "rumble",
    label: "Rumble",
    href: "https://rumble.com/c/whitehouse",
    viewBox: "0 0 24 24",
    paths: [
      "M14.4528 13.5458c0.8064 -0.6542 0.9297 -1.8381 0.2756 -2.6445a1.8802 1.8802 0 0 0 -0.2756 -0.2756 21.2127 21.2127 0 0 0 -4.3121 -2.776c-1.066 -0.51 -2.256 0.2 -2.4261 1.414a23.5226 23.5226 0 0 0 -0.14 5.5021c0.116 1.23 1.292 1.964 2.372 1.492a19.6285 19.6285 0 0 0 4.5062 -2.704v-0.008zm6.9322 -5.4002c2.0335 2.228 2.0396 5.637 0.014 7.8723A26.1487 26.1487 0 0 1 8.2946 23.846c-2.6848 0.6713 -5.4168 -0.914 -6.1662 -3.5781 -1.524 -5.2002 -1.3 -11.0803 0.17 -16.3045 0.772 -2.744 3.3521 -4.4661 6.0102 -3.832 4.9242 1.174 9.5443 4.196 13.0764 8.0121v0.002z",
    ],
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/WhiteHouse/",
    viewBox: "0 0 24 24",
    paths: [
      "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    ],
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@WhiteHouse",
    viewBox: "0 0 24 24",
    paths: [
      "M11.99 3.6s-7.5 0-9.38.49A3.091 3.091 0 00.49 6.22C0 8.11 0 12.01 0 12.01s0 3.91.49 5.77a3.06 3.06 0 002.12 2.12c1.9.5 9.38.5 9.38.5s7.52 0 9.4-.49c1.02-.28 1.84-1.08 2.1-2.12.5-1.87.5-5.77.5-5.77s.01-3.91-.5-5.8a2.954 2.954 0 00-2.1-2.1c-1.88-.52-9.4-.52-9.4-.52zM9.61 8.41l6.24 3.6-6.24 3.59V8.41z",
    ],
  },
];

export const WH_ANNOUNCEMENT_TEXT = "Download the Official White House App • Real-Time News • Live Updates • A Direct Line to the Administration →";
export const WH_QUICK_LINKS: WhQuickLink[] = [
  {
    "label": "News",
    "href": "#"
  },
  {
    "label": "Gallery",
    "href": "/gallery"
  },
  {
    "label": "Livestream",
    "href": "#"
  },
  {
    "label": "Transparency",
    "href": "#"
  },
  {
    "label": "SAVE America",
    "href": "#"
  },
  {
    "label": "Trump Accounts",
    "href": "#"
  },
  {
    "label": "Trump TV",
    "href": "#"
  },
  {
    "label": "Contact",
    "href": "/contact"
  }
];

export const WH_MOBILE_QUICK_LINKS: WhQuickLink[] = [
  { "label": "News", "href": "#" },
  { "label": "Contact", "href": "/contact" },
  { "label": "Transparency", "href": "#" },
  { "label": "SAVE America", "href": "#" },
  { "label": "Trump Accounts", "href": "#" },
  { "label": "Gallery", "href": "/gallery" },
  { "label": "Trump TV", "href": "#" },
  { "label": "Livestream", "href": "#" },
  { "label": "Investments", "href": "#" }
];
export const WH_MENU_TREE: WhMenuItem[] = [
  {
    "id": "menu-item-40",
    "label": "News",
    "href": "#",
    "children": [
      {
        "id": "menu-item-34017",
        "label": "Featured",
        "href": "#",
        "children": [
          {
            "id": "menu-item-6693",
            "label": "Releases",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-44254",
            "label": "Aliens",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34014",
            "label": "Lab Leak: The True Origins of Covid-19",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34012",
            "label": "January 6: A Date Which Will Live in Infamy",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34057",
            "label": "Arrested: Worst of the Worst",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-40644",
            "label": "This Is Our Why",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34013",
            "label": "Criminal Aliens Receiving Medicaid",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34015",
            "label": "The JFK Files",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34016",
            "label": "The RFK Files",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-52527",
            "label": "Sail On: Columbus Day",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-56261",
            "label": "Army-Navy",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-6695",
        "label": "Briefings & Statements",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6694",
        "label": "Fact Sheets",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6692",
        "label": "Presidential Actions",
        "href": "#",
        "children": [
          {
            "id": "menu-item-6752",
            "label": "Executive Orders",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-6753",
            "label": "Nominations & Appointments",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-6754",
            "label": "Presidential Memoranda",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-6755",
            "label": "Proclamations",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-6696",
        "label": "Remarks",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-34018",
        "label": "Research",
        "href": "#",
        "children": []
      }
    ]
  },
  {
    "id": "menu-item-39",
    "label": "Administration",
    "href": "#",
    "children": [
      {
        "id": "menu-item-6700",
        "label": "President Donald J. Trump",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6698",
        "label": "First Lady Melania Trump",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6699",
        "label": "Vice President JD Vance",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6701",
        "label": "Second Lady Usha Vance",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6697",
        "label": "The Cabinet",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-33114",
        "label": "Executive Office of The President",
        "href": "#",
        "children": [
          {
            "id": "menu-item-33115",
            "label": "Office of Management and Budget",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33116",
            "label": "Office of Science and Technology Policy",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33117",
            "label": "Council of Economic Advisors",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33118",
            "label": "Office of the National Cyber Director",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33119",
            "label": "Office of National Drug Control Policy",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33120",
            "label": "Council on Environmental Quality",
            "href": "#",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "id": "menu-item-8075",
    "label": "Media",
    "href": "#",
    "children": [
      {
        "id": "menu-item-51040",
        "label": "Trump TV",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-6595",
        "label": "Photo Gallery",
        "href": "/gallery",
        "children": []
      },
      {
        "id": "menu-item-12363",
        "label": "Video Library",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-22505",
        "label": "Livestream",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-10948",
        "label": "White House Wire",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-30590",
        "label": "Media Offenders",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-49649",
        "label": "Arcade",
        "href": "#",
        "children": []
      }
    ]
  },
  {
    "id": "menu-item-29161",
    "label": "Priorities",
    "href": "#",
    "children": [
      {
        "id": "menu-item-33121",
        "label": "Top Priorities",
        "href": "#",
        "children": [
          {
            "id": "menu-item-33122",
            "label": "Lead the World in SI",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33123",
            "label": "Grow the Economy",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33124",
            "label": "Strengthen National Security",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33125",
            "label": "Reform Government (DOGE)",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33126",
            "label": "Make America Healthy Again",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33127",
            "label": "Secure the Border",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33746",
            "label": "Unleash American Energy",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33128",
            "label": "Support Public Safety",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-35035",
            "label": "Protect Religious Liberty",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-33129",
        "label": "Key Initiatives",
        "href": "#",
        "children": [
          {
            "id": "menu-item-45023",
            "label": "Election Integrity & Government Transparency",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-35728",
            "label": "The SAVE America Act",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33130",
            "label": "Working Families Tax Cuts",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-45828",
            "label": "Ratepayer Protection Pledge",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-47619",
            "label": "Fraud Task Force",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-45593",
            "label": "Science: A New Golden Age",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-34335",
            "label": "School Choice",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33131",
            "label": "Freedom 250",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33132",
            "label": "SI.gov",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33969",
            "label": "Crypto",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33133",
            "label": "FIFA",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-44256",
            "label": "Agriculture",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-35947",
            "label": "Restoring Maritime Dominance",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33980",
            "label": "Fostering the Future",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33973",
            "label": "Summer Reading Challenge",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-33135",
        "label": "Make America Healthy Again",
        "href": "#",
        "children": [
          {
            "id": "menu-item-33136",
            "label": "The MAHA Report",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33275",
            "label": "The Great Healthcare Plan",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33138",
            "label": "TrumpRx",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33137",
            "label": "Eat Real Food",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-44255",
            "label": "Presidential Physical Fitness Test",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33979",
            "label": "Council on Sports, Fitness, and Nutrition",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-32504",
        "label": "Investments",
        "href": "#",
        "children": [
          {
            "id": "menu-item-29183",
            "label": "Major Investments in America",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-32506",
            "label": "Trump Accounts for Children",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-42631",
            "label": "Trump IRA",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33134",
            "label": "The Trump Gold Card",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-52526",
            "label": "Manufacturing Investments Map",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-32505",
            "label": "Pledge to America’s Youth",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-29155",
        "label": "Wins and Achievements",
        "href": "#",
        "children": []
      }
    ]
  },
  {
    "id": "menu-item-7480",
    "label": "About The White House",
    "href": "/about",
    "children": [
      {
        "id": "menu-item-31401",
        "label": "A Timeline",
        "href": "/about",
        "children": []
      },
      {
        "id": "menu-item-50426",
        "label": "History of the United States",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-54346",
        "label": "The Presidents",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-8597",
        "label": "Our Government",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-29801",
        "label": "America’s Founding",
        "href": "#",
        "children": [
          {
            "id": "menu-item-9424",
            "label": "Freedom 250",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-15752",
            "label": "The Founders Museum",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-8466",
            "label": "America’s Founding Fathers",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-29687",
            "label": "The Story of America: Video Series",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-16229",
            "label": "Road to Liberty: Video Series",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-16230",
            "label": "Signers of the Declaration of Independence",
            "href": "#",
            "children": []
          }
        ]
      },
      {
        "id": "menu-item-43000",
        "label": "Presidential Walk of Fame",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-33274",
        "label": "Holidays at The White House",
        "href": "#",
        "children": [
          {
            "id": "menu-item-31046",
            "label": "Christmas at The White House",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-56262",
            "label": "Advent Calendar",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33273",
            "label": "The White House Easter Egg Roll",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-56263",
            "label": "National Thanksgiving Turkey Pardon",
            "href": "#",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "id": "menu-item-7479",
    "label": "Get Involved",
    "href": "#",
    "children": [
      {
        "id": "menu-item-1063",
        "label": "Contact The White House",
        "href": "/contact",
        "children": []
      },
      {
        "id": "menu-item-44257",
        "label": "Presidential Greetings",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-1271",
        "label": "Visit The White House",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-39567",
        "label": "Download the White House App",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-7864",
        "label": "Apply for an Internship",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-33964",
        "label": "Find Your Representative",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-35727",
        "label": "SAVE America",
        "href": "#",
        "children": []
      },
      {
        "id": "menu-item-33732",
        "label": "Stay Informed",
        "href": "#",
        "children": [
          {
            "id": "menu-item-33733",
            "label": "Email Updates",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33734",
            "label": "Text WIN to 45470 for Alerts",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-39566",
            "label": "Download the White House App",
            "href": "#",
            "children": []
          },
          {
            "id": "menu-item-33744",
            "label": "Follow on Social Media",
            "href": "#",
            "children": []
          }
        ]
      }
    ]
  }
];
export const WH_FEATURED_CARDS: WhFeaturedCard[] = [
  {
    "menuId": "default",
    "index": 0,
    "title": "Official White House App",
    "href": "#",
    "localSrc": "/wh/menu/feat-default-0.jpg"
  },
  {
    "menuId": "default",
    "index": 1,
    "title": "365 Days of Wins",
    "href": "#",
    "localSrc": "/wh/menu/feat-default-1.jpg"
  },
  {
    "menuId": "menu-item-39",
    "index": 0,
    "title": "About President Trump",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-39-0.jpg"
  },
  {
    "menuId": "menu-item-39",
    "index": 1,
    "title": "About Vice President Vance",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-39-1.jpg"
  },
  {
    "menuId": "menu-item-40",
    "index": 0,
    "title": "365 Days of Wins",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-40-0.jpg"
  },
  {
    "menuId": "menu-item-40",
    "index": 1,
    "title": "Official White House App",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-40-1.jpg"
  },
  {
    "menuId": "menu-item-29161",
    "index": 0,
    "title": "The Great Healthcare Plan",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-29161-0.jpg"
  },
  {
    "menuId": "menu-item-29161",
    "index": 1,
    "title": "INVESTMENT ANNOUNCEMENTS",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-29161-1.jpg"
  },
  {
    "menuId": "menu-item-8075",
    "index": 0,
    "title": "White House Wire",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-8075-0.jpg"
  },
  {
    "menuId": "menu-item-8075",
    "index": 1,
    "title": "First Year in Office",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-8075-1.jpg"
  },
  {
    "menuId": "menu-item-7480",
    "index": 0,
    "title": "America's Founding",
    "href": "#",
    "localSrc": "/wh/menu/feat-menu-item-7480-0.jpg"
  },
  {
    "menuId": "menu-item-7480",
    "index": 1,
    "title": "East Wing Expansion",
    "href": "/about",
    "localSrc": "/wh/menu/feat-menu-item-7480-1.jpg"
  }
];


export interface WhGalleryFilter {
  slug: string;
  label: string;
}

export interface WhGalleryItem {
  id: string;
  title: string;
  href: string;
  localSrc: string;
  alt: string;
  date: string;
  tags: string[];
}

export const WH_GALLERY_TOTAL_PAGES = 62;

export const WH_GALLERY_FILTERS: WhGalleryFilter[] = [
  { slug: "", label: "Collections" },
  { slug: "actions", label: "Actions" },
  { slug: "bilateral-meetings", label: "Bilateral Meetings" },
  { slug: "cabinet-affairs", label: "Cabinet Affairs" },
  { slug: "conferences", label: "Conferences" },
  { slug: "events", label: "Events" },
  { slug: "flotus", label: "FLOTUS" },
  { slug: "governors", label: "Governors" },
  { slug: "visits", label: "Visits" },
];

export const WH_GALLERY_ITEMS: WhGalleryItem[] = [
  {
    id: "59141",
    title: "G20 Summit 2026 – December 15, 2026",
    href: "#photo-g20-summit-2026-december-15-2026",
    localSrc: "/wh/gallery/g-0.jpg",
    alt: "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026.",
    date: "December 15, 2026",
    tags: ["conferences", "bilateral-meetings", "visits"],
  },
  {
    id: "59077",
    title: "G20 Summit 2026 – December 14, 2026",
    href: "#photo-g20-summit-2026-december-14-2026",
    localSrc: "/wh/gallery/g-1.jpg",
    alt: "President Donald J. Trump participates in G20 Summit bilateral meetings and family photo at Trump National Doral, December 14, 2026.",
    date: "December 14, 2026",
    tags: ["conferences", "bilateral-meetings", "visits"],
  },
  {
    id: "58941",
    title: "Army – Navy — America’s Game, 2026",
    href: "#photo-army-navy-americas-game-2026",
    localSrc: "/wh/gallery/g-2.jpg",
    alt: "President Donald J. Trump attends the Army–Navy football game, December 2026.",
    date: "December 12, 2026",
    tags: ["events", "visits"],
  },
  {
    id: "56244",
    title:
      "President Donald J. Trump delivers remarks at the FBI National Academy graduation ceremony, December 10, 2026",
    href: "#photo-president-donald-j-trump-delivers-remarks-at-the-fbi-national-academy-graduation-ceremony-december-10-2026",
    localSrc: "/wh/gallery/g-3.jpg",
    alt: "President Donald J. Trump speaks at the FBI National Academy graduation ceremony, December 10, 2026.",
    date: "December 10, 2026",
    tags: ["events", "cabinet-affairs"],
  },
  {
    id: "56140",
    title:
      "President Donald J. Trump is presented with an 2026 NBA Championship Ring and jersey by New York Knicks CEO James Dolan in the Oval Office, December 7, 2026",
    href: "#photo-president-donald-j-trump-is-presented-with-an-2026-nba-championship-ring-and-jersey-by-new-york-knicks-ceo-james-dolan-in-the-oval-office-december-7-2026",
    localSrc: "/wh/gallery/g-4.jpg",
    alt: "President Donald J. Trump is presented with a 2026 NBA Championship Ring and jersey in the Oval Office, December 7, 2026.",
    date: "December 7, 2026",
    tags: ["events", "actions"],
  },
  {
    id: "55988",
    title:
      "President Donald J. Trump delivers remarks at the Reagan National Defense Forum, Friday, December 4, 2026",
    href: "#photo-president-donald-j-trump-delivers-remarks-at-the-reagan-national-defense-forum-friday-december-4-2026",
    localSrc: "/wh/gallery/g-5.jpg",
    alt: "President Donald J. Trump speaks at the Reagan National Defense Forum, December 4, 2026.",
    date: "December 4, 2026",
    tags: ["conferences", "cabinet-affairs"],
  },
  {
    id: "55969",
    title:
      "President Donald J. Trump delivers remarks at a groundbreaking ceremony for an expansion at TSMC in Phoenix, Arizona, December 4, 2026",
    href: "#photo-president-donald-j-trump-delivers-remarks-at-a-groundbreaking-ceremony-for-an-expansion-at-tsmc-in-phoenix-arizona-december-4-2026",
    localSrc: "/wh/gallery/g-6.jpg",
    alt: "President Donald J. Trump delivers remarks at the TSMC expansion groundbreaking ceremony in Phoenix, Arizona, December 4, 2026.",
    date: "December 4, 2026",
    tags: ["visits", "events", "actions"],
  },
  {
    id: "55932",
    title:
      "President Donald J. Trump and First Lady Melania Trump participate in the lighting of the National Christmas Tree, December 3, 2026",
    href: "#photo-president-donald-j-trump-and-first-lady-melania-trump-participate-in-the-lighting-of-the-national-christmas-tree-december-3-2026",
    localSrc: "/wh/gallery/g-7.jpg",
    alt: "President Donald J. Trump and First Lady Melania Trump at the National Christmas Tree lighting ceremony, December 3, 2026.",
    date: "December 3, 2026",
    tags: ["flotus", "events"],
  },
  {
    id: "55953",
    title:
      "President Donald J. Trump signs the Bipartisan American Affordability and Jobs Act on permitting reform",
    href: "#photo-president-donald-j-trump-signs-the-bipartisan-american-affordability-and-jobs-act-on-permitting-reform",
    localSrc: "/wh/gallery/g-8.jpg",
    alt: "President Donald J. Trump signs the Bipartisan American Affordability and Jobs Act on permitting reform.",
    date: "December 2, 2026",
    tags: ["actions", "governors"],
  },
  {
    id: "55884",
    title: "The White House, Christmas 2026",
    href: "#photo-the-white-house-christmas-2026",
    localSrc: "/wh/gallery/g-9.jpg",
    alt: "The White House decorated for Christmas 2026.",
    date: "December 1, 2026",
    tags: ["flotus", "events"],
  },
];


export interface WhAboutTimelineItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  markerLabel: string;
  markerTitle: string;
  localSrc: string;
}

export interface WhAboutBallroomSlide {
  id: string;
  title: string;
  alt: string;
  localSrc: string;
}

export interface WhAboutNarrativeSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const WH_ABOUT_STAGES: WhAboutTimelineItem[] = [
  {
    "id": "stage-1",
    "eyebrow": "STEP 1",
    "title": "Inspiration",
    "description": "For 150 years, Presidents, Administrations, and White House Staff have longed for a large event space on the White House complex that can hold substantially more guests than currently allowed. President Donald J. Trump has expressed his commitment to solving this problem on behalf of future Administrations and the American people.",
    "markerLabel": "1",
    "markerTitle": "Inspiration",
    "localSrc": "/wh/about/stage-0.jpg"
  },
  {
    "id": "stage-2",
    "eyebrow": "STEP 2",
    "title": "Planning",
    "description": "The White House State Ballroom will be a much-needed and exquisite addition of approximately 90,000 total square feet of ornately designed and carefully crafted space, with a seated capacity of 650 people — a significant increase from the 200-person seated capacity in the East Room of the White House. President Trump met with members of the White House Staff, the National Park Service, the White House Military Office, and the United States Secret Service to discuss design features and planning.",
    "markerLabel": "2",
    "markerTitle": "Planning",
    "localSrc": "/wh/about/stage-1.jpg"
  },
  {
    "id": "stage-3",
    "eyebrow": "STEP 3",
    "title": "Funding Secured",
    "description": "President Trump, and other patriot donors, have generously committed to donating the funds necessary to build this approximately $250 million dollar structure. The United States Secret Service will provide the necessary security enhancements and modifications.",
    "markerLabel": "3",
    "markerTitle": "Funding",
    "localSrc": "/wh/about/stage-2.jpg"
  },
  {
    "id": "stage-4",
    "eyebrow": "STEP 4",
    "title": "Architect Selected",
    "description": "President Trump selects McCrery Architects as lead architect, well-known for classical architectural design. CEO Jim McCrery said: “Presidents in the modern era have faced challenges hosting major events at the White House because it has been untouched since President Harry Truman. I am honored that President Trump has entrusted me to help bring this beautiful and necessary renovation to The People’s House, while preserving the elegance of its classical design and historical importance.\"",
    "markerLabel": "4",
    "markerTitle": "Architect Selected",
    "localSrc": "/wh/about/stage-3.jpg"
  },
  {
    "id": "stage-5",
    "eyebrow": "STEP 5",
    "title": "Construction Commences",
    "description": "The construction team will be headed by Clark Construction, and the engineering team will be led by AECOM. The project kicked off in September 2025, and is expected to be completed long before the end of President Trump’s term.",
    "markerLabel": "5",
    "markerTitle": "Construction Begins",
    "localSrc": "/wh/about/stage-4.jpg"
  },
  {
    "id": "stage-6",
    "eyebrow": "STEP 6",
    "title": "Progression",
    "description": "Make sure to check back here for completed phases of renovation.",
    "markerLabel": "6",
    "markerTitle": "Progression",
    "localSrc": "/wh/about/stage-5.jpg"
  },
  {
    "id": "stage-7",
    "eyebrow": "STEP 7",
    "title": "Completion",
    "description": "The White House Ballroom will be substantially separated from the main building of the White House, but at the same time, it’s theme and architectural heritage will be almost identical. The site of the new ballroom will be where the small, heavily changed, and reconstructed East Wing currently sits. The East Wing was constructed in 1902 and has been renovated and changed many times, with a second story added in 1942.",
    "markerLabel": "7",
    "markerTitle": "Completion",
    "localSrc": "/wh/about/stage-6.jpg"
  }
];

export const WH_ABOUT_BALLROOM_SLIDES: WhAboutBallroomSlide[] = [
  {
    "id": "ballroom-1",
    "title": "Interior View Looking South",
    "alt": "White House State Ballroom - Interior View Looking South Up",
    "localSrc": "/wh/about/ballroom-0.jpg"
  },
  {
    "id": "ballroom-2",
    "title": "Interior View Looking Southwest",
    "alt": "White House State Ballroom - Interior View Looking Southwest",
    "localSrc": "/wh/about/ballroom-1.jpg"
  },
  {
    "id": "ballroom-3",
    "title": "Interior View Looking West",
    "alt": "White House State Ballroom - Interior View Looking West",
    "localSrc": "/wh/about/ballroom-2.jpg"
  },
  {
    "id": "ballroom-4",
    "title": "Exterior View from East Colonnade Roof Terrace",
    "alt": "White House State Ballroom - Exterior View from East Colonnade Roof Terrace",
    "localSrc": "/wh/about/ballroom-3.jpg"
  },
  {
    "id": "ballroom-5",
    "title": "Exterior View from Southwest",
    "alt": "White House State Ballroom - Exterior View from Southwest",
    "localSrc": "/wh/about/ballroom-4.jpg"
  },
  {
    "id": "ballroom-6",
    "title": "Exterior View of Northeast Portico",
    "alt": "White House State Ballroom - Exterior View of Northeast Portico",
    "localSrc": "/wh/about/ballroom-5.jpg"
  },
  {
    "id": "ballroom-7",
    "title": "Exterior View from Northeast",
    "alt": "White House State Ballroom - Exterior View from Northeast",
    "localSrc": "/wh/about/ballroom-6.jpg"
  },
  {
    "id": "ballroom-8",
    "title": "Exterior View from Southeast",
    "alt": "White House State Ballroom - Exterior View from Southeast",
    "localSrc": "/wh/about/ballroom-7.jpg"
  },
  {
    "id": "ballroom-9",
    "title": "Interior View from South Lawn",
    "alt": "White House State Ballroom - Interior View from South Lawn",
    "localSrc": "/wh/about/ballroom-8.jpg"
  },
  {
    "id": "ballroom-10",
    "title": "View from Northeast",
    "alt": "White House State Ballroom - View from Northeast",
    "localSrc": "/wh/about/ballroom-9.jpg"
  },
  {
    "id": "ballroom-11",
    "title": "View from East",
    "alt": "White House State Ballroom - View from East",
    "localSrc": "/wh/about/ballroom-10.jpg"
  }
];

export const WH_ABOUT_MAJOR_EVENTS: WhAboutTimelineItem[] = [
  {
    "id": "event-1",
    "eyebrow": "1791-1800",
    "title": "Design Plans Commence",
    "description": "Our first president, George Washington, selected the site for the White House in 1791. The following year, the cornerstone was laid and a design submitted by Irish-born architect James Hoban was chosen. After eight years of construction, President John Adams and his wife Abigail moved into the still-unfinished residence.",
    "markerLabel": "1791-1800",
    "markerTitle": "Construction",
    "localSrc": "/wh/about/event-0.jpg"
  },
  {
    "id": "event-2",
    "eyebrow": "1814–1824",
    "title": "Rebuilding after War of 1812",
    "description": "During the War of 1812, British forces burned the White House in August 1814. Architect James Hoban led its reconstruction, restoring the original design with minor enhancements for durability, and President James Monroe moved in by 1817.",
    "markerLabel": "1814–1824",
    "markerTitle": "Rebuilding",
    "localSrc": "/wh/about/event-1.jpg"
  },
  {
    "id": "event-3",
    "eyebrow": "1824",
    "title": "Addition of South Portico",
    "description": "In 1817, President James Monroe took residence in the newly reconstructed White House, following its destruction by British forces in 1814. During his administration, the iconic South Portico was completed by 1824, designed by architect James Hoban to enhance the building’s aesthetic and provide a grand entrance facing the Potomac River.",
    "markerLabel": "1824",
    "markerTitle": "South Portico",
    "localSrc": "/wh/about/event-2.jpg"
  },
  {
    "id": "event-4",
    "eyebrow": "1829-1830",
    "title": "Addition of North Portico",
    "description": "In 1829, Andrew Jackson oversaw the addition of the North Portico.",
    "markerLabel": "1829-1830",
    "markerTitle": "North Portico",
    "localSrc": "/wh/about/event-3.jpg"
  },
  {
    "id": "event-5",
    "eyebrow": "1902",
    "title": "Addition of the West Wing",
    "description": "In 1902, President Theodore Roosevelt built the West Wing, replacing 19th-century greenhouses, and added a colonial garden and East Terrace, later part of the East Wing.",
    "markerLabel": "1902",
    "markerTitle": "West Wing",
    "localSrc": "/wh/about/event-4.jpg"
  },
  {
    "id": "event-6",
    "eyebrow": "1909",
    "title": "Addition of the Oval Office",
    "description": "In 1909, President William Howard Taft remodeled and expanded the West Wing, which included construction of the first Oval Office.",
    "markerLabel": "1909",
    "markerTitle": "Oval Office",
    "localSrc": "/wh/about/event-5.jpg"
  },
  {
    "id": "event-7",
    "eyebrow": "1913",
    "title": "Addition of Rose Garden",
    "description": "In 1913, under President Woodrow Wilson's administration, First Lady Ellen Wilson oversaw the transformation of the colonial garden into the modern Rose Garden, creating a more formalized and elegant outdoor space.",
    "markerLabel": "1913",
    "markerTitle": "Rose Garden",
    "localSrc": "/wh/about/event-6.jpg"
  },
  {
    "id": "event-8",
    "eyebrow": "1934-1942",
    "title": "Addition of the East Wing",
    "description": "Franklin D. Roosevelt expanded the West Wing in 1934, adding a second floor, basement, swimming pool, and relocating the Oval Office. In 1942, he constructed the East Wing for additional staff and wartime security, including a bomb shelter.",
    "markerLabel": "1934-1942",
    "markerTitle": "East Wing",
    "localSrc": "/wh/about/event-7.jpg"
  },
  {
    "id": "event-9",
    "eyebrow": "1948-1952",
    "title": "Total Reconstruction",
    "description": "In 1948, President Harry Truman undertook a “total reconstruction” of the White House’s interior, expanding its foundation and footprint — preserving only its exterior walls. The Truman Balcony provided the first family with a private outdoor space and enhanced the building’s aesthetics.",
    "markerLabel": "1948-1952",
    "markerTitle": "Reconstruction",
    "localSrc": "/wh/about/event-8.jpg"
  },
  {
    "id": "event-10",
    "eyebrow": "1970-1973",
    "title": "Addition of Briefing Room",
    "description": "In 1970, President Nixon converted the swimming pool into the press briefing room and added a bowling alley in the basement.",
    "markerLabel": "1970-1973",
    "markerTitle": "Briefing Room",
    "localSrc": "/wh/about/event-9.jpg"
  },
  {
    "id": "event-11",
    "eyebrow": "1998",
    "title": "Bill Clinton Scandal",
    "description": "President Bill Clinton's affair with intern Monica Lewinsky was exposed, leading to White House perjury investigations. The Oval Office trysts fueled impeachment for obstruction.",
    "markerLabel": "1998",
    "markerTitle": "Clinton Scandal",
    "localSrc": "/wh/about/event-10.jpg"
  },
  {
    "id": "event-12",
    "eyebrow": "2012",
    "title": "Muslim Brotherhood Visit",
    "description": "Obama hosts members of the Muslim Brotherhood, a group that promotes Islamist extremism and has ties to Hamas. The Muslim Brotherhood is a designated terrorist organization by nearly a dozen nations.",
    "markerLabel": "2012",
    "markerTitle": "Muslim Brotherhood",
    "localSrc": "/wh/about/event-11.jpg"
  },
  {
    "id": "event-13",
    "eyebrow": "2020",
    "title": "Tennis Pavilion",
    "description": "In 2020, First Lady Melania Trump oversaw the privately funded construction of a 1,200-square-foot tennis pavilion on the South Lawn, featuring a neo-classical design with a copper roof and limestone cladding. The elegant structure unifies the tennis court, Children's Garden, and Kitchen Garden, enhancing recreational opportunities for First Families.",
    "markerLabel": "2020",
    "markerTitle": "Tennis Pavilion",
    "localSrc": "/wh/about/event-12.jpg"
  },
  {
    "id": "event-14",
    "eyebrow": "2023",
    "title": "Cocaine Discovered",
    "description": "During Biden’s administration, a U.S. Secret Service agent discovered a small, zippered plastic bag containing cocaine in the West Wing entrance lobby. Speculation has pointed to Hunter Biden, an admitted drug user. Additional evidence includes a laptop, seized in 2019, which contains photos of frequent drug use alongside emails about foreign business dealings (Ukraine, China) involving his father, Joe, while he was Vice President.",
    "markerLabel": "2023",
    "markerTitle": "Cocaine Discovered",
    "localSrc": "/wh/about/event-13.jpg"
  },
  {
    "id": "event-15",
    "eyebrow": "2023-2024",
    "title": "Trans Day of Visibility",
    "description": "The Biden/Harris administration hosts transexuals at the White House in 2023, and goes on to establish the \"The Transgender Day of Visibility\" on the same day as Easter Sunday in 2024.",
    "markerLabel": "2023-2024",
    "markerTitle": "Trans Day of Visibility",
    "localSrc": "/wh/about/event-14.jpg"
  },
  {
    "id": "event-16",
    "eyebrow": "2025",
    "title": "North and South Flagpoles",
    "description": "In June 2025, President Donald Trump personally funded the installation of two 88-foot flagpoles on the North and South Lawns of the White House, a project he described as a personal gift to the nation. The flagpoles, designed to display large American flags, enhance the patriotic atmosphere of the White House grounds. A ceremonial flag-raising event on June 18 marked their completion, with Trump saluting as the Stars and Stripes were hoisted, all privately funded at no cost to taxpayers.",
    "markerLabel": "2025",
    "markerTitle": "North & South Flagpoles",
    "localSrc": "/wh/about/event-15.jpg"
  },
  {
    "id": "event-17",
    "eyebrow": "2025",
    "title": "Rose Garden Renovations",
    "description": "In August 2025, President Trump completed a $2 million Rose Garden renovation, funded through the generosity of private citizens, replacing the lawn with beautiful lime stone tiles inspired by Mar-a-Lago. The design enhances event functionality by preventing soggy ground and preserves historic rose bushes. President Trump hosted the inaugural \"Rose Garden Club\" dinner for Republican lawmakers, and the renovated space continues to serve as a venue for events.",
    "markerLabel": "2025",
    "markerTitle": "Rose Garden Renovations",
    "localSrc": "/wh/about/event-16.jpg"
  },
  {
    "id": "event-18",
    "eyebrow": "2025",
    "title": "Oval Office Renovations",
    "description": "In March 2025, President Donald Trump initiated a privately funded renovation of the Oval Office, incorporating gold filigree, historic portraits, and custom carvings inspired by his Mar-a-Lago estate. Completed by August 2025, the updates enhanced the room’s aesthetic with elegant gold-accented decor, creating a refined setting for high-level meetings and showcasing America as the greatest nation in history.",
    "markerLabel": "2025",
    "markerTitle": "Oval Office Renovations",
    "localSrc": "/wh/about/event-17.jpg"
  },
  {
    "id": "event-19",
    "eyebrow": "2025",
    "title": "East Wing Renovations",
    "description": "The East Wing renovations, started in September 2025, will add a 90,000-square-foot ballroom for 1,000 guests, enhancing state visit capabilities, funded once again through the generosity of private citizens, corporations, and donors including President Trump himself. The $250 million project includes modernized offices and bulletproof glass, upgrading the historic 1902 structure while preserving the main residence.",
    "markerLabel": "2025",
    "markerTitle": "East Wing Renovations",
    "localSrc": "/wh/about/event-18.jpg"
  },
  {
    "id": "event-20",
    "eyebrow": "2026",
    "title": "UFC Freedom 250",
    "description": "On June 14, 2026, the iconic South Lawn of the White House transformed into a thunderous battlefield for UFC Freedom 250, the first major professional sporting event ever staged on presidential grounds. In a spectacular celebration of America's 250th birthday, thousands gathered under the stars as fighters clashed inside a specially built Octagon, with President Trump and UFC CEO Dana White ringside for an unforgettable night of raw American grit and athletic excellence.",
    "markerLabel": "2026",
    "markerTitle": "UFC Freedom 250",
    "localSrc": "/wh/about/event-19.jpg"
  }
];

export const WH_ABOUT_NARRATIVE_SECTIONS: WhAboutNarrativeSection[] = [
  {
    "id": "history",
    "heading": "History",
    "paragraphs": [
      "Our first president, George Washington, selected the site for the White House in 1791. The following year, the cornerstone was laid and a design submitted by Irish-born architect James Hoban was chosen. After eight years of construction, President John Adams and his wife Abigail moved into the still-unfinished residence. During the War of 1812, the British set fire to the President’s House, and James Hoban was appointed to rebuild it. James Monroe moved into the building in 1817, and during his administration, the South Portico was constructed. In 1829, Andrew Jackson oversaw the addition of the North Portico. Various proposals were put forward during the late 19th century to significantly expand the President’s House or to build an entirely new residence, but these plans were never realized.",
      "In 1902, President Theodore Roosevelt began a major renovation of the White House, including the relocation of the President’s offices from the Second Floor of the Residence to the newly constructed temporary Executive Office Building (now known as the West Wing). The Roosevelt renovation was planned and carried out by the famous New York architectural firm McKim, Mead and White. Roosevelt’s successor, President William Howard Taft, had the Oval Office constructed within an enlarged office wing.",
      "Less than fifty years after the Roosevelt renovation, the White House was already showing signs of serious structural weakness. President Harry S. Truman began a renovation of the building in which everything but the outer walls was dismantled. The reconstruction was overseen by architect Lorenzo Winslow, and in 1952, the Truman family moved back into the White House.",
      "Every president since John Adams has occupied the White House, and the history of this building extends far beyond the construction of its walls. From the Ground Floor Corridor rooms, transformed from their early use as service areas, to the State Floor rooms, where countless leaders and dignitaries have been entertained, the White House is both the home of the President of the United States and his family, and a living museum of American history. The White House remains a place where history continues to unfold."
    ],
    "bullets": [
      "There are 132 rooms, 35 bathrooms, and 6 levels in the Residence. There are also 412 doors, 147 windows, 28 fireplaces, 8 staircases, and 3 elevators.",
      "The White House kitchen is able to serve dinner to as many as 140 guests and hors d’oeuvres to more than 1,000.",
      "The White House requires 570 gallons of paint to cover its outside surface.",
      "At various times in history, the White House has been known as the “President’s Palace,” the “President’s House,” and the “Executive Mansion.”",
      "President Theodore Roosevelt officially gave the White House its current name in 1901."
    ]
  },
  {
    "id": "east-wing-expansion",
    "heading": "East Wing Expansion",
    "paragraphs": [
      "For over 150 years, Presidents, administrations, and White House staff have sought a larger event space on the White House complex to accommodate more guests. President Donald J. Trump is committed to addressing this need for future administrations and the American people.",
      "The White House, among the world’s most beautiful and historic structures, cannot currently host major events for world leaders without erecting a large, unsightly tent 100 yards from the main entrance. The White House State Ballroom will add approximately 90,000 square feet of ornate, meticulously crafted space, with a seated capacity of 650—more than tripling the East Room’s 200-person limit.",
      "President Trump has convened meetings with White House staff, the National Park Service, the White House Military Office, and the United States Secret Service to review design and planning.",
      "He has selected McCrery Architects as lead firm, renowned for classical design and based in Washington, D.C. CEO Jim McCrery said: “Presidents in the modern era have faced challenges hosting major events at the White House because it has been untouched since President Harry Truman. I am honored that President Trump has entrusted me to help bring this beautiful and necessary renovation to The People’s House, while preserving the elegance of its classical design and historical importance.”",
      "Clark Construction will lead the construction team, with AECOM overseeing engineering.",
      "Construction commenced in September 2025 and is projected to conclude well before the end of President Trump’s term.",
      "President Trump, and other patriot donors, have generously donated the funds for this $250 million project. The United States Secret Service will implement required security measures.",
      "The ballroom will stand apart from the main White House but mirror its architectural theme and heritage. It will replace the East Wing, built in 1902 and extensively modified, including a 1942 second-story addition.",
      "White House Chief of Staff Susie Wiles said the following: “President Trump is a builder at heart and has an extraordinary eye for detail. The President and the Trump White House are fully committed to working with the appropriate organizations to preserving the special history of the White House while building a beautiful ballroom that can be enjoyed by future Administrations and generations of Americans to come.”",
      "The White House will provide ongoing public updates."
    ]
  }
];


export interface WhContactOption {
  value: string;
  label: string;
}

export const WH_CONTACT_PULLQUOTE = {
  quote:
    "“In everything we do, my administration will be inspired by a strong pursuit of excellence and unrelenting success.  We will not forget our country, we will not forget our Constitution, and we will not forget our God.”",
  cite: "President Donald J. Trump – January 20, 2025",
} as const;

export const WH_CONTACT_ADDRESS = {
  heading: "All mail for the First Family is received at:",
  lines: [
    "The White House",
    "1600 Pennsylvania Avenue, N.W.",
    "Washington, D.C. 20500",
  ],
} as const;

export const WH_CONTACT_COUNTRY_DENYLIST = [
  "US",
  "USA",
  "United States",
  "United States of America",
  "America",
] as const;

export const WH_CONTACT_SUBJECTS: WhContactOption[] = [
  {
    "value": "Contact the President",
    "label": "Contact the President"
  },
  {
    "value": "Contact the Vice President",
    "label": "Contact the Vice President"
  },
  {
    "value": "Help with a Federal Agency",
    "label": "Help with a Federal Agency"
  },
  {
    "value": "Request a Presidential Greeting",
    "label": "Request a Presidential Greeting"
  }
];

export const WH_CONTACT_PREFIXES: WhContactOption[] = [
  {
    "value": "Mr.",
    "label": "Mr."
  },
  {
    "value": "Mr. and Mrs.",
    "label": "Mr. and Mrs."
  },
  {
    "value": "Mrs.",
    "label": "Mrs."
  },
  {
    "value": "Ms.",
    "label": "Ms."
  },
  {
    "value": "Dr.",
    "label": "Dr."
  },
  {
    "value": "Admiral",
    "label": "Admiral"
  },
  {
    "value": "Airman",
    "label": "Airman"
  },
  {
    "value": "Airman Basic",
    "label": "Airman Basic"
  },
  {
    "value": "Airman First Class",
    "label": "Airman First Class"
  },
  {
    "value": "Brigadier General",
    "label": "Brigadier General"
  },
  {
    "value": "Captain",
    "label": "Captain"
  },
  {
    "value": "Chaplain",
    "label": "Chaplain"
  },
  {
    "value": "Chief Master Sergeant",
    "label": "Chief Master Sergeant"
  },
  {
    "value": "Chief Master Sergeant of the Air Force",
    "label": "Chief Master Sergeant of the Air Force"
  },
  {
    "value": "Chief Petty Officer",
    "label": "Chief Petty Officer"
  },
  {
    "value": "Chief Warrant Officer",
    "label": "Chief Warrant Officer"
  },
  {
    "value": "Chief Warrant Officer Five",
    "label": "Chief Warrant Officer Five"
  },
  {
    "value": "Chief Warrant Officer Four",
    "label": "Chief Warrant Officer Four"
  },
  {
    "value": "Chief Warrant Officer Three",
    "label": "Chief Warrant Officer Three"
  },
  {
    "value": "Chief Warrant Officer Two",
    "label": "Chief Warrant Officer Two"
  },
  {
    "value": "Colonel",
    "label": "Colonel"
  },
  {
    "value": "Command Chief Master Sergeant",
    "label": "Command Chief Master Sergeant"
  },
  {
    "value": "Command Sergeant Major",
    "label": "Command Sergeant Major"
  },
  {
    "value": "Commander",
    "label": "Commander"
  },
  {
    "value": "Commodore Admiral",
    "label": "Commodore Admiral"
  },
  {
    "value": "Constructionman",
    "label": "Constructionman"
  },
  {
    "value": "Corporal",
    "label": "Corporal"
  },
  {
    "value": "Ensign",
    "label": "Ensign"
  },
  {
    "value": "First Lieutenant",
    "label": "First Lieutenant"
  },
  {
    "value": "First Sergeant",
    "label": "First Sergeant"
  },
  {
    "value": "Fleet Admiral",
    "label": "Fleet Admiral"
  },
  {
    "value": "Fleet Command Master Chief",
    "label": "Fleet Command Master Chief"
  },
  {
    "value": "Force Command Master Chief",
    "label": "Force Command Master Chief"
  },
  {
    "value": "General",
    "label": "General"
  },
  {
    "value": "Gunnery Sergeant",
    "label": "Gunnery Sergeant"
  },
  {
    "value": "Lance Corporal",
    "label": "Lance Corporal"
  },
  {
    "value": "Lieutenant",
    "label": "Lieutenant"
  },
  {
    "value": "Lieutenant Colonel",
    "label": "Lieutenant Colonel"
  },
  {
    "value": "Lieutenant Commander",
    "label": "Lieutenant Commander"
  },
  {
    "value": "Lieutenant General",
    "label": "Lieutenant General"
  },
  {
    "value": "Lieutenant Junior Grade",
    "label": "Lieutenant Junior Grade"
  },
  {
    "value": "Major",
    "label": "Major"
  },
  {
    "value": "Major General",
    "label": "Major General"
  },
  {
    "value": "Master Chief Petty Officer",
    "label": "Master Chief Petty Officer"
  },
  {
    "value": "Master Chief Petty Officer of the Coast Guard",
    "label": "Master Chief Petty Officer of the Coast Guard"
  },
  {
    "value": "Master Chief Petty Officer of the Command",
    "label": "Master Chief Petty Officer of the Command"
  },
  {
    "value": "Master Chief Petty Officer of the Fleet",
    "label": "Master Chief Petty Officer of the Fleet"
  },
  {
    "value": "Master Chief Petty Officer of the Navy",
    "label": "Master Chief Petty Officer of the Navy"
  },
  {
    "value": "Master Gunnery Sergeant",
    "label": "Master Gunnery Sergeant"
  },
  {
    "value": "Master Sergeant",
    "label": "Master Sergeant"
  },
  {
    "value": "Petty Officer",
    "label": "Petty Officer"
  },
  {
    "value": "Petty Officer First Class",
    "label": "Petty Officer First Class"
  },
  {
    "value": "Petty Officer Second Class",
    "label": "Petty Officer Second Class"
  },
  {
    "value": "Petty Officer Third Class",
    "label": "Petty Officer Third Class"
  },
  {
    "value": "Platoon Sergeant",
    "label": "Platoon Sergeant"
  },
  {
    "value": "Private",
    "label": "Private"
  },
  {
    "value": "Private First Class",
    "label": "Private First Class"
  },
  {
    "value": "Rear Admiral",
    "label": "Rear Admiral"
  },
  {
    "value": "Rear Admiral Lower Half",
    "label": "Rear Admiral Lower Half"
  },
  {
    "value": "Rear Admiral Upper Half",
    "label": "Rear Admiral Upper Half"
  },
  {
    "value": "Retired Officer",
    "label": "Retired Officer"
  },
  {
    "value": "Seaman",
    "label": "Seaman"
  },
  {
    "value": "Second Lieutenant",
    "label": "Second Lieutenant"
  },
  {
    "value": "Senior Airman",
    "label": "Senior Airman"
  },
  {
    "value": "Senior Chief Petty Officer",
    "label": "Senior Chief Petty Officer"
  },
  {
    "value": "Senior Master Sergeant",
    "label": "Senior Master Sergeant"
  },
  {
    "value": "Sergeant",
    "label": "Sergeant"
  },
  {
    "value": "Sergeant First Class",
    "label": "Sergeant First Class"
  },
  {
    "value": "Sergeant Major",
    "label": "Sergeant Major"
  },
  {
    "value": "Sergeant Major of the Army",
    "label": "Sergeant Major of the Army"
  },
  {
    "value": "Sergeant Major of the Marine Corps",
    "label": "Sergeant Major of the Marine Corps"
  },
  {
    "value": "Specialist",
    "label": "Specialist"
  },
  {
    "value": "Staff Sergeant",
    "label": "Staff Sergeant"
  },
  {
    "value": "Technical Sergeant",
    "label": "Technical Sergeant"
  },
  {
    "value": "Vice Admiral",
    "label": "Vice Admiral"
  },
  {
    "value": "Warrant Officer",
    "label": "Warrant Officer"
  },
  {
    "value": "Other (Enter in Comments below)",
    "label": "Other (Enter in Comments below)"
  }
];

export const WH_CONTACT_SUFFIXES: WhContactOption[] = [
  {
    "value": "Jr.",
    "label": "Jr."
  },
  {
    "value": "Sr.",
    "label": "Sr."
  },
  {
    "value": "II",
    "label": "II"
  },
  {
    "value": "III",
    "label": "III"
  },
  {
    "value": "IV",
    "label": "IV"
  }
];

export const WH_CONTACT_APPELLATIONS: WhContactOption[] = [
  {
    "value": "Ph.D.",
    "label": "Ph.D."
  },
  {
    "value": "Ed.D.",
    "label": "Ed.D."
  },
  {
    "value": "M.D.",
    "label": "M.D."
  },
  {
    "value": "USA",
    "label": "USA"
  },
  {
    "value": "USA, Retired",
    "label": "USA, Retired"
  },
  {
    "value": "USAR",
    "label": "USAR"
  },
  {
    "value": "USAR, Retired",
    "label": "USAR, Retired"
  },
  {
    "value": "ARNG",
    "label": "ARNG"
  },
  {
    "value": "ARNG, Retired",
    "label": "ARNG, Retired"
  },
  {
    "value": "USN",
    "label": "USN"
  },
  {
    "value": "USN, Retired",
    "label": "USN, Retired"
  },
  {
    "value": "USNR",
    "label": "USNR"
  },
  {
    "value": "USNR, Retired",
    "label": "USNR, Retired"
  },
  {
    "value": "USMC",
    "label": "USMC"
  },
  {
    "value": "USMC, Retired",
    "label": "USMC, Retired"
  },
  {
    "value": "USAF",
    "label": "USAF"
  },
  {
    "value": "USAF, Retired",
    "label": "USAF, Retired"
  },
  {
    "value": "ANG",
    "label": "ANG"
  },
  {
    "value": "ANG, Retired",
    "label": "ANG, Retired"
  },
  {
    "value": "USCG",
    "label": "USCG"
  },
  {
    "value": "USCG, Retired",
    "label": "USCG, Retired"
  },
  {
    "value": "USCGR",
    "label": "USCGR"
  },
  {
    "value": "USCGR, Retired",
    "label": "USCGR, Retired"
  },
  {
    "value": "USSF",
    "label": "USSF"
  },
  {
    "value": "USSF, Retired",
    "label": "USSF, Retired"
  }
];

export const WH_CONTACT_STATES: WhContactOption[] = [
  {
    "value": "AL",
    "label": "Alabama"
  },
  {
    "value": "AK",
    "label": "Alaska"
  },
  {
    "value": "AS",
    "label": "American Samoa"
  },
  {
    "value": "AZ",
    "label": "Arizona"
  },
  {
    "value": "AR",
    "label": "Arkansas"
  },
  {
    "value": "AA",
    "label": "Armed Forces Americas"
  },
  {
    "value": "AE",
    "label": "Armed Forces Europe"
  },
  {
    "value": "AP",
    "label": "Armed Forces Pacific"
  },
  {
    "value": "CA",
    "label": "California"
  },
  {
    "value": "CO",
    "label": "Colorado"
  },
  {
    "value": "CT",
    "label": "Connecticut"
  },
  {
    "value": "DE",
    "label": "Delaware"
  },
  {
    "value": "DC",
    "label": "District of Columbia"
  },
  {
    "value": "FM",
    "label": "Federated Micronesia"
  },
  {
    "value": "FL",
    "label": "Florida"
  },
  {
    "value": "GA",
    "label": "Georgia"
  },
  {
    "value": "GU",
    "label": "Guam"
  },
  {
    "value": "HI",
    "label": "Hawaii"
  },
  {
    "value": "ID",
    "label": "Idaho"
  },
  {
    "value": "IL",
    "label": "Illinois"
  },
  {
    "value": "IN",
    "label": "Indiana"
  },
  {
    "value": "IA",
    "label": "Iowa"
  },
  {
    "value": "KS",
    "label": "Kansas"
  },
  {
    "value": "KY",
    "label": "Kentucky"
  },
  {
    "value": "LA",
    "label": "Louisiana"
  },
  {
    "value": "ME",
    "label": "Maine"
  },
  {
    "value": "MH",
    "label": "Marshall Islands"
  },
  {
    "value": "MD",
    "label": "Maryland"
  },
  {
    "value": "MA",
    "label": "Massachusetts"
  },
  {
    "value": "MI",
    "label": "Michigan"
  },
  {
    "value": "MN",
    "label": "Minnesota"
  },
  {
    "value": "MS",
    "label": "Mississippi"
  },
  {
    "value": "MO",
    "label": "Missouri"
  },
  {
    "value": "MT",
    "label": "Montana"
  },
  {
    "value": "NE",
    "label": "Nebraska"
  },
  {
    "value": "NV",
    "label": "Nevada"
  },
  {
    "value": "NH",
    "label": "New Hampshire"
  },
  {
    "value": "NJ",
    "label": "New Jersey"
  },
  {
    "value": "NM",
    "label": "New Mexico"
  },
  {
    "value": "NY",
    "label": "New York"
  },
  {
    "value": "NC",
    "label": "North Carolina"
  },
  {
    "value": "ND",
    "label": "North Dakota"
  },
  {
    "value": "MP",
    "label": "Northern Mariana Islands"
  },
  {
    "value": "OH",
    "label": "Ohio"
  },
  {
    "value": "OK",
    "label": "Oklahoma"
  },
  {
    "value": "OR",
    "label": "Oregon"
  },
  {
    "value": "PW",
    "label": "Palau"
  },
  {
    "value": "PA",
    "label": "Pennsylvania"
  },
  {
    "value": "PR",
    "label": "Puerto Rico"
  },
  {
    "value": "RI",
    "label": "Rhode Island"
  },
  {
    "value": "SC",
    "label": "South Carolina"
  },
  {
    "value": "SD",
    "label": "South Dakota"
  },
  {
    "value": "TN",
    "label": "Tennessee"
  },
  {
    "value": "TX",
    "label": "Texas"
  },
  {
    "value": "VI",
    "label": "U.S. Virgin Islands"
  },
  {
    "value": "UM",
    "label": "United States Minor Outlying Islands"
  },
  {
    "value": "UT",
    "label": "Utah"
  },
  {
    "value": "VT",
    "label": "Vermont"
  },
  {
    "value": "VA",
    "label": "Virginia"
  },
  {
    "value": "WA",
    "label": "Washington"
  },
  {
    "value": "WV",
    "label": "West Virginia"
  },
  {
    "value": "WI",
    "label": "Wisconsin"
  },
  {
    "value": "WY",
    "label": "Wyoming"
  }
];


export interface WhProductPhoto {
  id: string;
  localSrc: string;
  alt: string;
  width: number;
  height: number;
  isPortrait: boolean;
}

export const WH_PRODUCT_EVENT = {
  eyebrowLabel: "Galleries",
  eyebrowHref: "/gallery",
  title: "G20 Summit 2026 – December 15, 2026",
  date: "December 15, 2026",
  location: "Trump National Doral · Miami, Florida",
  description:
    "President Donald J. Trump participates in bilateral dinners, multilateral signing events, plenary sessions on Innovation and Energy Abundance, and a press conference during the 2026 G20 Summit in Miami, Florida.",
} as const;

export const WH_PRODUCT_PHOTOS: WhProductPhoto[] = [
  {
    "id": "g20-photo-01",
    "localSrc": "/wh/product/photo-00.jpg",
    "alt": "President Donald J. Trump bids farewell to Chinese President Xi JinPing after a bilateral dinner at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-02",
    "localSrc": "/wh/product/photo-01.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-03",
    "localSrc": "/wh/product/photo-02.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-04",
    "localSrc": "/wh/product/photo-03.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-05",
    "localSrc": "/wh/product/photo-04.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-06",
    "localSrc": "/wh/product/photo-05.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-07",
    "localSrc": "/wh/product/photo-06.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-08",
    "localSrc": "/wh/product/photo-07.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-09",
    "localSrc": "/wh/product/photo-08.jpg",
    "alt": "President Donald J. Trump participates in a pull-aside meeting with Polish President Karol Nawrocki at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 800,
    "height": 1200,
    "isPortrait": true
  },
  {
    "id": "g20-photo-10",
    "localSrc": "/wh/product/photo-09.jpg",
    "alt": "President Donald J. Trump poses for photos with Japanese Prime Minister Sanae Takaichi during a pull-aside meeting with Polish President Karol Nawrocki at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-11",
    "localSrc": "/wh/product/photo-10.jpg",
    "alt": "President Donald J. Trump participates in a pull-aside meeting with Polish President Karol Nawrocki at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-12",
    "localSrc": "/wh/product/photo-11.jpg",
    "alt": "President Donald J. Trump attends the G20 plenary session on “Innovation”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-13",
    "localSrc": "/wh/product/photo-12.jpg",
    "alt": "President Donald J. Trump attends the G20 plenary session on “Innovation”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-14",
    "localSrc": "/wh/product/photo-13.jpg",
    "alt": "President Donald J. Trump attends the G20 plenary session on “Innovation”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Molly Riley)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-15",
    "localSrc": "/wh/product/photo-14.jpg",
    "alt": "President Donald J. Trump bids farewell to Chinese President Xi JinPing after a bilateral dinner at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-16",
    "localSrc": "/wh/product/photo-15.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-17",
    "localSrc": "/wh/product/photo-16.jpg",
    "alt": "President Donald J. Trump holds a press conference at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-18",
    "localSrc": "/wh/product/photo-17.jpg",
    "alt": "President Donald J. Trump participates in a bilateral meeting with Japanese Prime Minister Sanae Takaichi at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-19",
    "localSrc": "/wh/product/photo-18.jpg",
    "alt": "President Donald J. Trump participates in a bilateral meeting with Japanese Prime Minister Sanae Takaichi at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-20",
    "localSrc": "/wh/product/photo-19.jpg",
    "alt": "President Donald J. Trump participates in a bilateral meeting with Japanese Prime Minister Sanae Takaichi at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-21",
    "localSrc": "/wh/product/photo-20.jpg",
    "alt": "President Donald J. Trump participates in a bilateral meeting with Qatari Prime Minister Mohammed bin Abdulrahman bin Jassim Al Thani at the G20 Summit at Trump National Doral in Miami, Florida, Tuesday, December 15, 2026. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-22",
    "localSrc": "/wh/product/photo-21.jpg",
    "alt": "President Donald J. Trump speaks with UK Prime Minister Andy Burnham after the G20 plenary session on “Innovation”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-23",
    "localSrc": "/wh/product/photo-22.jpg",
    "alt": "President Donald J. Trump attends the G20 plenary session on “Innovation”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-24",
    "localSrc": "/wh/product/photo-23.jpg",
    "alt": "President Donald J. Trump attends the G20 plenary session on “Innovation”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-25",
    "localSrc": "/wh/product/photo-24.jpg",
    "alt": "President Donald J. Trump attends the G20 plenary session on “Energy Abundance”, Tuesday, December 15, 2026, at the G20 Summit at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-26",
    "localSrc": "/wh/product/photo-25.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-27",
    "localSrc": "/wh/product/photo-26.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-28",
    "localSrc": "/wh/product/photo-27.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-29",
    "localSrc": "/wh/product/photo-28.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-30",
    "localSrc": "/wh/product/photo-29.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-31",
    "localSrc": "/wh/product/photo-30.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  },
  {
    "id": "g20-photo-32",
    "localSrc": "/wh/product/photo-31.jpg",
    "alt": "President Donald J. Trump participates in a multilateral signing event with President Recep Tayyip Erdogan of Turkey, Prime Minister Nikol Pashinyan of Armenia, President Ilham Aliyev of Azerbaijan, President Shavkat Mirziyoyev of Uzbekistan, and President Kassym Jomart Tokayev of Kazakhstan, Tuesday, December 15, 2026, during the G20 at Trump National Doral in Miami, Florida. (Official White House Photo by Daniel Torok)",
    "width": 1200,
    "height": 800,
    "isPortrait": false
  }
];
