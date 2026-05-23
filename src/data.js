import HeroImage from "/assets/Foto.jpeg";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/php.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools7,
    nama: "Laravel",
    ket: "Framework",
    dad: "700",
  },
  {
    id: 7,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools12,
    nama: "Php",
    ket: "Language",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1200",
  },
];

import Proyek1 from "/assets/proyek/circle-app.png";
import Proyek2 from "/assets/proyek/receipt-manager.png";
import Proyek3 from "/assets/proyek/zeepstep.png";
import Proyek4 from "/assets/proyek/link-pilot.png";
import Proyek5 from "/assets/proyek/celestia-potrait.png";
import Proyek6 from "/assets/proyek/proyek6.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Waduh",
    desk: "Platform media sosial sederhana seperti Threads yang mendukung realtime posting dan interaksi pengguna menggunakan WebSocket.",
    tools: ["React", "Express.js", "Supabase", "WebSocket"],
    link: "https://circle-app-ui.vercel.app/",
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Receipt Manager AI",
    desk: "Aplikasi manajemen struk belanja berbasis AI untuk membantu pengguna menyimpan, mengelola, dan menganalisis pengeluaran dengan lebih praktis.",
    tools: ["Next.js", "Supabase", "AI Integration"],
    link: "https://receipt-manager-sooty.vercel.app/",
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "ZeepStep",
    desk: "Website e-commerce modern dengan tampilan responsif dan pengalaman belanja yang nyaman untuk pengguna.",
    tools: ["Next.js", "Supabase", "TailwindCSS"],
    link: "https://zappstep.vercel.app/",
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "LinkPilot.",
    desk: "Platform short link dan QR generator untuk mempermudah pembagian link serta membantu pengguna melacak statistik klik secara realtime.",
    tools: ["React", "Express.js", "Supabase", "TailwindCSS"],
    link: "https://link-pilot-app.vercel.app/",
    dad: "400",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Celestia Potrait",
    desk: "Aplikasi booking layanan berbasis web yang memudahkan pengguna melakukan reservasi jadwal secara online serta membantu admin mengelola slot booking agar tidak terjadi bentrok.",
    tools: ["Laravel", "TailwindCSS"],
    link: "https://www.celestiapotrait.my.id/",
    dad: "500",
  },
];