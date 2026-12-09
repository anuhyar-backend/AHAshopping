export type Product = {
  id: string;
  f: number;
  n: string;
  c: string;
  i: string;
  cat: string;
  cols: [string, string][];
  sz: string[];
  d: string;
};

export type BagItem = {
  id: string;
  n: string;
  c: string;
  col: string;
  s: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "plum",
    f: 0,
    n: "Plum Banarasi saree",
    c: "w_plum",
    i: "w2",
    cat: "Sarees",
    cols: [
      ["Plum", "#3f2a63"],
      ["Teal", "#1e6f74"],
    ],
    sz: ["Free size"],
    d: "Banarasi zari border on deep plum silk.",
  },
  {
    id: "pink",
    f: 0,
    n: "Rani Kanchi silk",
    c: "w_pink",
    i: "w7",
    cat: "Sarees",
    cols: [
      ["Rani", "#c2185b"],
      ["Gold", "#c9a24b"],
    ],
    sz: ["Free size"],
    d: "Rani pink silk with a contrast pallu.",
  },
  {
    id: "yellow",
    f: 0,
    n: "Paithani silk saree",
    c: "w_yellow",
    i: "w10",
    cat: "Sarees",
    cols: [
      ["Mustard", "#e0a21b"],
      ["Red", "#c8102e"],
    ],
    sz: ["Free size"],
    d: "Paithani weave with a peacock pallu.",
  },
  {
    id: "ivory",
    f: 0,
    n: "Ivory sharara set",
    c: "w_ivory",
    i: "w3",
    cat: "Festive sets",
    cols: [
      ["Ivory", "#ece4d6"],
      ["Mint", "#cfe5da"],
    ],
    sz: ["S", "M", "L", "XL", "XXL", "3XL"],
    d: "Layered sharara with sheer dupatta.",
  },
  {
    id: "red",
    f: 0,
    n: "Crimson twirl gown",
    c: "w_red",
    i: "w4",
    cat: "Gowns",
    cols: [
      ["Crimson", "#c8102e"],
      ["Wine", "#6d1230"],
    ],
    sz: ["S", "M", "L", "XL", "XXL"],
    d: "Floor-length flare for receptions.",
  },
  {
    id: "emerald",
    f: 0,
    n: "Emerald wrap gown",
    c: "w_emerald",
    i: "w5",
    cat: "Gowns",
    cols: [["Emerald", "#1f7a6a"]],
    sz: ["M", "L", "XL", "XXL", "3XL", "4XL", "5XL"],
    d: "Flowing wrap gown, up to 5XL.",
  },
  {
    id: "white",
    f: 0,
    n: "Ivory tissue saree",
    c: "w_white",
    i: "w8",
    cat: "Sarees",
    cols: [["Ivory", "#efe6d2"]],
    sz: ["Free size"],
    d: "Tissue silk with gold border.",
  },
  {
    id: "kpair",
    f: 1,
    n: "Sibling party pair",
    c: "k_pair",
    i: "k1",
    cat: "Boys",
    cols: [["Black & red", "#2b2b2b"]],
    sz: ["2Y", "4Y", "6Y", "8Y"],
    d: "Matching looks for brother and sister.",
  },
  {
    id: "kden",
    f: 1,
    n: "Denim ruffle frock",
    c: "k_denim",
    i: "k4",
    cat: "Girls",
    cols: [["Denim", "#4f6c9c"]],
    sz: ["3Y", "5Y", "7Y", "9Y"],
    d: "Tiered frock with a pink jacket.",
  },
  {
    id: "krose",
    f: 1,
    n: "Rose print frock",
    c: "k_rose",
    i: "k2",
    cat: "Girls",
    cols: [["Rose", "#e7a7bd"]],
    sz: ["1Y", "2Y", "3Y", "4Y", "5Y", "6Y"],
    d: "Soft cotton daily frock.",
  },
  {
    id: "klav",
    f: 1,
    n: "Lavender cosy set",
    c: "k_lav",
    i: "k3",
    cat: "Girls",
    cols: [["Lavender", "#b7a2e0"]],
    sz: ["2Y", "4Y", "6Y", "8Y"],
    d: "Hooded robe with pants.",
  },
  {
    id: "achkan",
    f: 2,
    n: "Ivory achkan sherwani",
    c: "m_achkan",
    i: "m1",
    cat: "Sherwanis",
    cols: [
      ["Ivory", "#ece4d2"],
      ["Gold", "#c9a24b"],
    ],
    sz: ["38", "40", "42", "44", "46"],
    d: "Self-embroidered achkan for weddings.",
  },
  {
    id: "sher",
    f: 2,
    n: "Thread-work sherwani",
    c: "m_sherwani",
    i: "m4",
    cat: "Sherwanis",
    cols: [["Cream", "#e8dcc4"]],
    sz: ["38", "40", "42", "44"],
    d: "Fine thread-work with straight pants.",
  },
  {
    id: "jacket",
    f: 2,
    n: "Jacket style kurta",
    c: "m_jacket",
    i: "m6",
    cat: "Fusion",
    cols: [["White", "#f1efe9"]],
    sz: ["M", "L", "XL", "2XL"],
    d: "Kurta with an embroidered jacket.",
  },
  {
    id: "myel",
    f: 2,
    n: "Mustard silk kurta",
    c: "m_yellow",
    i: "m8",
    cat: "Kurtas",
    cols: [
      ["Mustard", "#e2a72b"],
      ["Maroon", "#6f1a2a"],
    ],
    sz: ["M", "L", "XL", "2XL", "3XL"],
    d: "Festive silk kurta with stole.",
  },
  {
    id: "fusion",
    f: 2,
    n: "Beige bandhgala set",
    c: "m_fusion",
    i: "m5",
    cat: "Fusion",
    cols: [["Beige", "#d6c3a2"]],
    sz: ["M", "L", "XL", "2XL"],
    d: "Modern co-ord for sangeet nights.",
  },
  {
    id: "mwhite",
    f: 2,
    n: "Classic white kurta",
    c: "m_white",
    i: "m7",
    cat: "Kurtas",
    cols: [["White", "#f2f0ea"]],
    sz: ["M", "L", "XL", "2XL", "3XL"],
    d: "Chikan-style kurta pyjama.",
  },
  {
    id: "msage",
    f: 2,
    n: "Sage cotton kurta",
    c: "m_sage",
    i: "m2",
    cat: "Kurtas",
    cols: [["Sage", "#7e9a72"]],
    sz: ["M", "L", "XL", "2XL"],
    d: "Breathable everyday kurta.",
  },
  {
    id: "couple",
    f: 3,
    n: "Wedding couple set",
    c: "f_couple",
    i: "f1",
    cat: "Couple",
    cols: [["Red", "#c8102e"]],
    sz: ["On request"],
    d: "Bridal lehenga and sherwani in one colour story.",
  },
  {
    id: "lehenga",
    f: 3,
    n: "Mother-daughter lehenga",
    c: "w_lehenga",
    i: "w11",
    cat: "Mother & daughter",
    cols: [["Red", "#c8102e"]],
    sz: ["S", "M", "L", "XL", "Girls 4-14Y"],
    d: "Zari lehenga, also in girls sizes.",
  },
  {
    id: "bride",
    f: 3,
    n: "Bridal Banarasi saree",
    c: "w_bride",
    i: "w12",
    cat: "Bridal",
    cols: [["Red", "#c8102e"]],
    sz: ["Free size"],
    d: "Red Banarasi with heavy zari.",
  },
  {
    id: "fkids",
    f: 3,
    n: "Sibling twinning pair",
    c: "k_pair",
    i: "k1",
    cat: "Kids",
    cols: [["Black & red", "#2b2b2b"]],
    sz: ["2Y", "4Y", "6Y", "8Y"],
    d: "Brother and sister that match.",
  },
];

export const FLOORS: [string, string, string, string, string][] = [
  ["Women", "First floor", "Sarees, kurtis, gowns and festive sets", "#8f0d24", "w_pink"],
  ["Kids", "Second floor", "Newborn to 15 years", "#1d3fa6", "k_denim"],
  ["Men", "Third floor", "Sherwanis, kurtas and Indo-western", "#1d2333", "m_achkan"],
  ["Family", "Fourth floor", "Twinning sets for every function", "#b3541e", "f_couple"],
];

export type HeroSlide = {
  c: string;
  lab: string;
  k: string;
  t: string;
  p: string;
  id: string;
  intro?: boolean;
};

export const HERO: HeroSlide[] = [
  {
    c: "w_plum",
    lab: "Festive Kanchi",
    k: "Welcome to",
    t: "AHA <i>Shopping Mall</i>",
    p: "Four floors of sarees, lehengas, sherwanis and kidswear for the whole family in Vijayawada.",
    id: "plum",
    intro: true,
  },
  {
    c: "m_achkan",
    lab: "Royal Sherwani",
    k: "For the groom",
    t: "The Royal <i>Achkan</i>",
    p: "Ivory thread-work sherwanis for weddings and receptions.",
    id: "achkan",
  },
  {
    c: "w_red",
    lab: "Party Gown",
    k: "Reception nights",
    t: "Crimson <i>Twirl</i>",
    p: "Flared gowns that move with every step.",
    id: "red",
  },
  {
    c: "k_denim",
    lab: "Little Shoppers",
    k: "Kids floor",
    t: "Party <i>Frocks</i>",
    p: "Frocks, sharara and Jodhpuris from newborn to 15 years.",
    id: "kden",
  },
  {
    c: "f_couple",
    lab: "Wedding Pair",
    k: "Fourth floor",
    t: "Made to <i>Match</i>",
    p: "Couple sets in one colour story for the big day.",
    id: "couple",
  },
  {
    c: "w_yellow",
    lab: "Paithani Silk",
    k: "Silk room",
    t: "Pure <i>Paithani</i>",
    p: "Peacock pallus and gold borders for poojas and weddings.",
    id: "yellow",
  },
  {
    c: "m_yellow",
    lab: "Haldi Yellow",
    k: "Men's floor",
    t: "Mustard for the <i>Haldi</i>",
    p: "Silk kurtas with matching stoles, M to 3XL.",
    id: "myel",
  },
  {
    c: "w_emerald",
    lab: "Up to 5XL",
    k: "Every size",
    t: "Emerald <i>Flow</i>",
    p: "Wrap gowns and kurtis in sizes S to 5XL.",
    id: "emerald",
  },
  {
    c: "m_jacket",
    lab: "Indo-western",
    k: "Sangeet night",
    t: "Jacket <i>Kurta</i>",
    p: "Layered kurtas with embroidered jackets.",
    id: "jacket",
  },
  {
    c: "w_pink",
    lab: "Rani Silk",
    k: "Wedding season",
    t: "Rani <i>Kanchi</i>",
    p: "Rich pink silk with a contrast pallu.",
    id: "pink",
  },
];

export const STORIES: [string, string, number, string][] = [
  ["Sarees", "w_pink", 0, "Sarees"],
  ["Lehengas", "w_lehenga", 3, "Mother & daughter"],
  ["Gowns", "w_red", 0, "Gowns"],
  ["Kurtis", "w_ivory", 0, "Festive sets"],
  ["Kids", "k_rose", 1, "All"],
  ["Sherwanis", "m_sherwani", 2, "Sherwanis"],
  ["Kurtas", "m_yellow", 2, "Kurtas"],
  ["Twinning", "f_couple", 3, "All"],
  ["5XL", "w_emerald", 0, "Gowns"],
  ["Bridal", "w_bride", 3, "Bridal"],
];

export const OCCASIONS: [string, string, string][] = [
  ["Wedding", "Bridal silks, sherwanis, couple sets", "w12"],
  ["Haldi", "Yellows for the whole family", "m8"],
  ["Sangeet", "Gowns and Indo-western", "w4"],
  ["Reception", "Twirl gowns and achkans", "m1"],
  ["Pooja & festivals", "Pattu sarees and kurtas", "w1"],
  ["Birthday", "Party frocks and kids sets", "k4"],
  ["Office", "Linen kurtis and cotton kurtas", "w8"],
];

export const SILKS: [string, string, string][] = [
  ["s1", "Purple Kanchi silk", "Contrast zari pallu"],
  ["s2", "Marigold soft silk", "Festive gold trellis"],
  ["s3", "Wine silver buti", "Silver zari motifs"],
  ["s4", "Rose pink silk", "Day wedding pick"],
  ["s5", "Tangerine Banarasi", "Sangeet colour"],
  ["s6", "Peacock print", "Office to occasion"],
  ["s7", "Sage lotus vine", "Pastel and light"],
];

export const REELS: [string, string, string][] = [
  ["DgNbxS2y-kT", "12 kalis of mirror magic", "w11"],
  ["DgsKMEzIgB8", "Mermaid frocks for little princesses", "k4"],
  ["DgiBY7aoH6J", "Like father, like son", "m8"],
  ["DgVHIsGScuE", "The viral Paithani kurti is back", "w10"],
  ["DgkmxiNo9ta", "Two royal looks for boys", "m6"],
  ["DfzrXQPywjj", "Pastel dreams sharara", "w3"],
  ["Dgm4WFwyood", "Luxury look, seven colours", "w5"],
];
