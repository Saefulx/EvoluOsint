export type Person = {
  id: number;
  fullName: string;
  gender: "Male" | "Female";
  age: number;
  dob: Date;
  nik: string; // dummy
  location: { city: string; province: string; country: string };
  address: string;
  phones: string[];
  emails: string[];
  usernames: { twitter: string; instagram: string; tiktok: string; threads: string };
  socials: string[];
  company: string;
  position: string;
  education: string;
  maritalStatus: "Married" | "Single";
  followers: { twitter: number; instagram: number; tiktok: number };
  tags: string[];
  riskScore: number;
  matchConfidence: number;
};

export type Mention = {
  id: number;
  personId: number;
  name: string;
  platform: "Twitter" | "Instagram" | "TikTok";
  sentiment: "Positive" | "Negative" | "Neutral";
  text: string;
  ts: Date;
  engagement: number;
  virality: number;
};

const platforms = ["Twitter", "Instagram", "TikTok"] as const;
const sentiments = ["Positive", "Negative", "Neutral"] as const;
export const PLATFORMS = platforms;
export const SENTIMENTS = sentiments;

const cities = [
  "Jakarta","Bandung","Surabaya","Semarang","Yogyakarta","Makassar","Medan","Palembang","Bogor","Depok",
  "Tangerang","Bekasi","Malang","Denpasar","Pontianak","Samarinda","Banjarmasin","Pekanbaru","Padang","Manado"
];
const provinces = ["DKI Jakarta","Jawa Barat","Jawa Timur","Jawa Tengah","DI Yogyakarta","Sulawesi Selatan","Sumatera Utara","Sumatera Selatan","Banten","Bali"];
const occupations = ["Digital Marketing Specialist","Software Engineer","Product Manager","Journalist","Content Creator","Research Analyst","Community Organizer","Lecturer","Designer","Data Scientist"];
const educations = ["Universitas Indonesia","Institut Teknologi Bandung","Universitas Gadjah Mada","Universitas Airlangga","BINUS University","Telkom University"];
const NAMES = [
  "Budi Santoso","Siti Rahma","Andi Wijaya","Dewi Kartika","Rudi Hartono","Fitri Ananda","Agus Saputra","Nadia Putri","Yusuf Maulana","Rina Kurnia",
  "Dian Lestari","Bayu Prasetyo","Ayu Wulandari","Rizky Hidayat","Hanif Akbar","Mega Sari","Tono Prabowo","Larasati","Fajar Nugraha","Vina Oktavia",
  "Arif Setiawan","Maya Salsabila","Eka Putra","Lala Nuraini","Gilang Prakoso","Putri Amanda","Rangga Saputra","Salsa Amelia","Daffa Pratama","Nabila Zahra",
  "Yoga Firmansyah","Rani Prameswari","Iqbal Maulana","Wahyu Hadi","Citra Ayuni","Helmi Fauzan","Dwi Aprilia","Kiki Ramadhan","Selvi Anindya","Naufal Rizky",
  "Reza Mahendra","Farah Diba","Raka Aditya","Salsa Widya","Ilham Kurnia","Sari Melati","Rendy Aji","Tika Laras","Andre Saputra","Zahra Aulia"
];

function seededRand(seed: number){ const x = Math.sin(seed) * 10000; return x - Math.floor(x); }
const pick = <T,>(arr: readonly T[], s: number) => arr[Math.floor(seededRand(s)*arr.length)%arr.length];
const pad = (n: number, w=2) => String(n).padStart(w, "0");

export function genPeople(): Person[] {
  const list: Person[] = [];
  for(let i=0;i<50;i++){
    const fullName = NAMES[i];
    const age = 22 + Math.floor(seededRand(i+200)*23);
    const city = pick(cities,i+300);
    const province = pick(provinces,i+310);
    const dob = new Date(1990 + (i%10), (i%12), 1 + (i%27));
    const nik = `${pad(31 + (i%9))}${pad(5 + (i%12))}${pad(10 + (i%20))}${pad(85 + (i%14))}${pad(1000 + i,4)}${pad(10 + (i%89),2)}`; // dummy-only
    const base = fullName.split(" ")[0].toLowerCase();
    const email1 = `${base}.${fullName.split(" ").slice(-1)[0].toLowerCase()}@mail.demo.id`;
    const email2 = `${base}${pad(i,2)}@inbox.test`;
    const phone1 = `+628${Math.floor(111000000 + seededRand(i+500)*888999999)}`;
    const phone2 = `+628${Math.floor(8210000 + seededRand(i+510)*9899999)}`;
    const usernames = {
      twitter: `@${base}_${pad(i,2)}`,
      instagram: `@${base}.ig${i}`,
      tiktok: `@${base}tok${pad(i,2)}`,
      threads: `@${base}_threads${i}`,
    };
    const socials = [
      `https://twitter.com/${usernames.twitter.slice(1)}`,
      `https://instagram.com/${usernames.instagram.slice(1)}`,
      `https://tiktok.com/${usernames.tiktok}`,
    ];
    const address = `${Math.floor(1+seededRand(i+540)*200)} Jl. Mawar Raya, ${city}, ${province}`;
    const company = ["PT Nusantara Digital","PT Cakra Media","PT Sinar Data","PT Langit Terbuka","CV Beta Karya"][i%5];
    const position = pick(occupations,i+600);
    const edu = pick(educations,i+700);
    const gender = i%2===0?"Male":"Female";
    const riskScore = Math.round(seededRand(i+520)*100);
    const matchConfidence = 85 + Math.round(seededRand(i+530)*15);
    list.push({
      id:i+1, fullName, age, gender, dob, nik,
      location:{city, province, country:"Indonesia"}, address,
      phones:[phone1, phone2], emails:[email1,email2], usernames, socials,
      company, position, education: edu, maritalStatus: i%5===0?"Married":"Single",
      followers:{ twitter: 200+Math.round(seededRand(i+800)*20000), instagram: 500+Math.round(seededRand(i+810)*50000), tiktok: 300+Math.round(seededRand(i+820)*30000) },
      tags:["Tech Savvy","Community","Civic","Creator","Analyst"].slice(0,1+(i%5)), riskScore, matchConfidence
    });
  }
  return list;
}

export function genMentions(PEOPLE: Person[]): Mention[] {
  const arr: Mention[] = []; const start = new Date("2025-09-01T07:00:00").getTime();
  for(let i=0;i<50;i++){
    const ts = new Date(start + i*60*60*1000*(0.6 + seededRand(i+3)*2.1));
    const personId = (i%50)+1;
    arr.push({
      id:i+1, personId, name: PEOPLE[personId-1].fullName,
      platform: pick(platforms, i+23), sentiment: pick(sentiments, i+41),
      text:`Posting #${i+1} membahas demo EvoluOsint oleh ${PEOPLE[personId-1].fullName}`,
      ts, engagement: Math.floor(50 + seededRand(i+61)*950), virality: Math.round(seededRand(i+11)*100)
    });
  }
  return arr;
}
