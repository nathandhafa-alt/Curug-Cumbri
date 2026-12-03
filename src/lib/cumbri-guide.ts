export const SUMMIT_ELEVATION_METERS = 638;
export const SUNRISE_WINDOW_START_HOUR = 3;
export const SUNRISE_WINDOW_END_HOUR = 6;
export const TEKTOK_HEAT_WARNING_HOUR = 9;

export const VISIT_HOURS = Array.from({ length: 24 }, (_, hour) => hour);

export function isSunriseWindowHour(hour: number) {
  return hour >= SUNRISE_WINDOW_START_HOUR && hour <= SUNRISE_WINDOW_END_HOUR;
}

export const ROUTES = [
  {
    id: "wonogiri",
    name: "Via Wonogiri",
    village: "Desa Kepyar",
    region: "Purwantoro, Kabupaten Wonogiri · Jawa Tengah",
    plusCode: "5854+P92",
    mapQuery: "5854+P92, Desa Kepyar, Purwantoro, Wonogiri",
    accessNote: "Akses menuju area padang sabana dan basecamp di sekitar warung warga.",
    parkingNote:
      "Parkir motor dan mobil dekat warung warga sekitar basecamp; pastikan kapasitas dan tarif kepada pengelola.",
  },
  {
    id: "ponorogo",
    name: "Via Ponorogo",
    village: "Desa Pagerukir",
    region: "Sampung, Kabupaten Ponorogo · Jawa Timur",
    plusCode: "5854+P9",
    mapQuery: "5854+P9, Desa Pagerukir, Sampung, Ponorogo",
    accessNote: "Pintu masuk dari sisi Jawa Timur menuju kawasan Bukit Cumbri.",
    parkingNote:
      "Tanyakan kondisi jalan serta pilihan parkir mobil dan motor kepada basecamp sebelum berangkat.",
  },
];

export const TRAIL_STAGES = [
  {
    number: "01",
    title: "Basecamp & parkir",
    detail: "Persiapan sebelum berangkat; cek kondisi jalur dan tanyakan informasi lokal.",
    terrain: "Persiapan",
  },
  {
    number: "02",
    title: "Pos 1 & Pos 2",
    detail: "Jalur tanah yang relatif landai dan ramah untuk pendaki pemula.",
    terrain: "Landai",
  },
  {
    number: "03",
    title: "Padang sabana",
    detail: "Area lapang di bawah puncak arah Purwantoro, populer sebagai camping ground.",
    terrain: "Area terbuka",
  },
  {
    number: "04",
    title: "Puncak berbatu",
    detail: "Bagian terakhir menanjak dan berbatu, dengan panorama 360° desa, kota, dan persawahan.",
    terrain: "Terjal",
  },
];

export const GEAR_CHECKLIST = [
  { id: "shoes", label: "Sepatu outdoor dengan grip kuat", note: "untuk batuan puncak" },
  { id: "windbreaker", label: "Jaket windbreaker", note: "untuk angin dini hari" },
  { id: "headlamp", label: "Senter atau headlamp", note: "untuk mulai sebelum matahari terbit" },
  { id: "sun-protection", label: "Tabir surya dan topi", note: "untuk sabana yang terbuka" },
  { id: "water", label: "Air minum", note: "bawa bekal secukupnya" },
];

export const NEARBY_FACILITIES = [
  { name: "Mushola Darul Arrohman", detail: "Buka 24 jam" },
  { name: "Warung logistik basecamp", detail: "Persediaan perjalanan" },
  { name: "Kebun Jambu Mete", detail: "Daya tarik di sekitar jalur" },
  { name: "Cumbri Watu Kenong", detail: "Titik atraksi sekitar" },
];

export const VISITOR_HIGHLIGHTS = [
  {
    title: "Jalur bersahabat",
    detail: "Pos 1 dan Pos 2 relatif landai, cocok untuk pendaki pemula.",
  },
  {
    title: "Sabana untuk berkemah",
    detail: "Area lapang di bawah puncak menjadi daya tarik untuk camping.",
  },
  {
    title: "Panorama 360°",
    detail: "Pemandangan kota, desa, dan persawahan terbuka dari puncak.",
  },
];