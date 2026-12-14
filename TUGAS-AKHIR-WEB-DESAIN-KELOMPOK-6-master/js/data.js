const SERVICES = [
  {
    id: "crew-cut",
    name: "The Classic Cut",
    category: "Hair",
    description: "Crew cut adalah potongan rambut pria pendek yang klasik, rapi, dan mudah dirawat.",
    duration: 30,
    price: 150000,
    image:
      "https://i.pinimg.com/474x/22/cd/cf/22cdcf66419c8545d433958db16219c3.jpg",
  },
  {
    id: "skin-fade",
    name: "wolf cut",
    category: "Hair",
    description: "model potongan rambut berlapis (layered) yang memadukan gaya shag era 1970-an dan mullet era 1980-an.",
    duration: 60,
    price: 250000,
    image:
      "https://www.watsons.co.id/en/blog/latest-trend-id/6-gaya-rambut-wolf-cut-pria-yang-keren-abis",
  },
  {
    id: "beard-shape",
    name: "Beard Shape Up",
    category: "Beard",
    description: "Rapikan bentuk jenggot, lengkap dengan perawatan ekstra.",
    duration: 30,
    price: 300000,
    image:
      "https://barbarossabrothers.com/cdn/shop/products/cut-throat-razor-the-cutlass-buffalo-horn-518046_1800x1800.jpg?v=1704011653",
  },
  {
    id: "cut-beard",
    name: "Cut + Beard",
    category: "Combo",
    description: "Satu paket untuk rambut dan jenggot yang lebih rapi.",
    duration: 75,
    price: 650000,
    image:
      "https://images-prod-1.getsquire.com/f500803a-45c8-44b5-8ca0-39007d2cbd3e_img_3297.jpeg",
  },
  {
    id: "head-shave",
    name: "Head Shave",
    category: "Hair",
    description: "Cukuran kepala bersih dan rapi, dengan hasil yang nyaman.",
    duration: 40,
    price: 400000,
    image:
      "https://cdn.prod.website-files.com/6672a2a0411fe821d4b8fd72/67d17839f32f493c20e74465_DSC09543_resized.jpg",
  },
  {
    id: "quick-trim",
    name: "The Quick Trim",
    category: "Hair",
    description: "Rapikan potongan rambut saat waktumu terbatas.",
    duration: 25,
    price: 250000,
    image:
      "https://cdn.webshopapp.com/shops/232994/files/488110278/top-10-best-verkochte-tondeuses.jpg",
  },
];
const STYLISTS = [
  {
    id: "raka",
    name: "Raka Pratama",
    specialty: "Potongan klasik · Gunting",
    experience: "8 tahun pengalaman",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "arya",
    name: "Arya Santoso",
    specialty: "Fade · Gaya modern",
    experience: "6 tahun pengalaman",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "dimas",
    name: "Dimas Putra",
    specialty: "Jenggot · Cukur handuk hangat",
    experience: "10 tahun pengalaman",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "bima",
    name: "Bima Aditya",
    specialty: "Potongan bertekstur · Styling",
    experience: "5 tahun pengalaman",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85",
  },
];
const TIMES = [
  "09:00",
  "09:45",
  "10:30",
  "11:15",
  "13:00",
  "13:45",
  "14:30",
  "15:15",
  "16:00",
  "16:45",
];
const formatPrice = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
