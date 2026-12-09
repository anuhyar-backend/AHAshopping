export const AHA_CONFIG = {
  whatsapp: "919999999999",
  phone: "+91 99999 99999",
  timings: "10:00 am to 9:30 pm, all days",
  address:
    "40-6-10, Revenue Colony Road, Fortune Murali Park Road, M.G. Road, Vijayawada",
  landmark: "Opposite Subway, near Karachi Bakery",
  family: "A unit of Sri Sobhanachala Banian Shop",
  shortAddress:
    "Fortune Murali Park Road, M.G. Road, Vijayawada, opposite Subway near Karachi Bakery",
  mapsLink:
    "https://www.google.com/maps/dir/?api=1&destination=AHA+Shopping+Mall,+40-6-10,+Revenue+Colony+Road,+Fortune+Murali+Park+Road,+M.G.+Road,+Vijayawada",
  reviewsLink:
    "https://www.google.com/maps/search/?api=1&query=AHA+Shopping+Mall+Vijayawada",
  instagram: "https://www.instagram.com/ahashoppingmall/",
  instagramHandle: "@ahashoppingmall",
  rating: "3.9",
  reviewCount: 98,
  videoSlots: [
    "Today 5 pm",
    "Today 7 pm",
    "Tomorrow 11 am",
    "Tomorrow 4 pm",
  ],
  showSampleNotes: true,
};

export const cut = (name: string) => `/cut/${name}.webp`;
export const img = (name: string) => `/img/${name}.jpg`;

export function waLink(text: string) {
  return `https://wa.me/${AHA_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function sampleNote(text: string) {
  return AHA_CONFIG.showSampleNotes ? `${text} (sample)` : text;
}
