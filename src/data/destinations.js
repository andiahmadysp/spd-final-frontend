export const allDestinations = [
  { id: 1, name: 'Kawah Ijen', category: 'Alam', region: 'Jawa', city: 'Banyuwangi, Jawa Timur', rating: 4.8, reviews: 412, price: 75000, priceLabel: 'Rp75.000' },
  { id: 2, name: 'Nasi Padang Sari Bundo', category: 'Kuliner', region: 'Sumatera', city: 'Padang, Sumatera Barat', rating: 4.6, reviews: 301, price: 35000, priceLabel: 'Rp25k-50k' },
  { id: 3, name: 'Villa Ubud Retreat', category: 'Penginapan', region: 'Bali', city: 'Ubud, Bali', rating: 4.9, reviews: 156, price: 600000, priceLabel: 'Rp450k-900k' },
  { id: 4, name: 'Candi Borobudur', category: 'Budaya', region: 'Jawa', city: 'Magelang, Jawa Tengah', rating: 4.9, reviews: 890, price: 50000, priceLabel: 'Rp50.000' },
  { id: 5, name: 'Danau Toba', category: 'Alam', region: 'Sumatera', city: 'Samosir, Sumatera Utara', rating: 4.7, reviews: 523, price: 0, priceLabel: 'Gratis' },
  { id: 6, name: 'Pasar Terapung Lok Baintan', category: 'Budaya', region: 'Kalimantan', city: 'Banjarmasin, Kalimantan Selatan', rating: 4.5, reviews: 178, price: 0, priceLabel: 'Gratis' },
  { id: 7, name: 'Raja Ampat', category: 'Alam', region: 'Papua', city: 'Raja Ampat, Papua Barat', rating: 4.9, reviews: 670, price: 1000000, priceLabel: 'Rp1.000.000' },
  { id: 8, name: 'Sate Klathak Pak Pong', category: 'Kuliner', region: 'Jawa', city: 'Bantul, Yogyakarta', rating: 4.7, reviews: 245, price: 30000, priceLabel: 'Rp20k-40k' },
  { id: 9, name: 'Green Hotel Bandung', category: 'Penginapan', region: 'Jawa', city: 'Bandung, Jawa Barat', rating: 4.6, reviews: 98, price: 450000, priceLabel: 'Rp300k-600k' },
  { id: 10, name: 'Tanah Lot', category: 'Budaya', region: 'Bali', city: 'Tabanan, Bali', rating: 4.7, reviews: 512, price: 60000, priceLabel: 'Rp60.000' },
  { id: 11, name: 'Pantai Kuta', category: 'Alam', region: 'Bali', city: 'Badung, Bali', rating: 4.5, reviews: 890, price: 0, priceLabel: 'Gratis' },
  { id: 12, name: 'Gili Trawangan', category: 'Alam', region: 'NTB', city: 'Lombok Utara, NTB', rating: 4.8, reviews: 612, price: 20000, priceLabel: 'Rp20.000' },
  { id: 13, name: 'Bunaken', category: 'Alam', region: 'Sulawesi', city: 'Manado, Sulawesi Utara', rating: 4.9, reviews: 445, price: 150000, priceLabel: 'Rp150.000' },
  { id: 14, name: 'Tana Toraja', category: 'Budaya', region: 'Sulawesi', city: 'Toraja, Sulawesi Selatan', rating: 4.8, reviews: 276, price: 40000, priceLabel: 'Rp40.000' },
  { id: 15, name: 'Warung Sate Kambing Pak Slamet', category: 'Kuliner', region: 'Jawa', city: 'Yogyakarta', rating: 4.4, reviews: 132, price: 25000, priceLabel: 'Rp25.000' },
];

export const regionDestinations = {
  Bali: [
    { id: 10, name: 'Tanah Lot', category: 'Budaya', city: 'Tabanan, Bali', rating: 4.7, reviews: 512, price: 60000, priceLabel: 'Rp60.000' },
    { id: 11, name: 'Pantai Kuta', category: 'Alam', city: 'Badung, Bali', rating: 4.5, reviews: 890, price: 0, priceLabel: 'Gratis' },
    { id: 3, name: 'Ubud Monkey Forest', category: 'Alam', city: 'Ubud, Bali', rating: 4.6, reviews: 334, price: 80000, priceLabel: 'Rp80.000' },
  ],
  Jawa: [
    { id: 1, name: 'Kawah Ijen', category: 'Alam', city: 'Banyuwangi, Jawa Timur', rating: 4.8, reviews: 412, price: 75000, priceLabel: 'Rp75.000' },
    { id: 4, name: 'Candi Borobudur', category: 'Budaya', city: 'Magelang, Jawa Tengah', rating: 4.9, reviews: 890, price: 50000, priceLabel: 'Rp50.000' },
    { id: 16, name: 'Malioboro', category: 'Kuliner', city: 'Yogyakarta', rating: 4.5, reviews: 601, price: 0, priceLabel: 'Gratis' },
  ],
  Sumatera: [
    { id: 5, name: 'Danau Toba', category: 'Alam', city: 'Samosir, Sumatera Utara', rating: 4.7, reviews: 523, price: 0, priceLabel: 'Gratis' },
    { id: 17, name: 'Bukit Lawang', category: 'Alam', city: 'Langkat, Sumatera Utara', rating: 4.6, reviews: 287, price: 35000, priceLabel: 'Rp35.000' },
    { id: 2, name: 'Nasi Padang Sari Bundo', category: 'Kuliner', city: 'Padang, Sumatera Barat', rating: 4.6, reviews: 301, price: 35000, priceLabel: 'Rp25k-50k' },
  ],
  Sulawesi: [
    { id: 13, name: 'Bunaken', category: 'Alam', city: 'Manado, Sulawesi Utara', rating: 4.9, reviews: 445, price: 150000, priceLabel: 'Rp150.000' },
    { id: 14, name: 'Tana Toraja', category: 'Budaya', city: 'Toraja, Sulawesi Selatan', rating: 4.8, reviews: 276, price: 40000, priceLabel: 'Rp40.000' },
    { id: 18, name: 'Pantai Losari', category: 'Alam', city: 'Makassar, Sulawesi Selatan', rating: 4.4, reviews: 398, price: 0, priceLabel: 'Gratis' },
  ],
  NTB: [
    { id: 12, name: 'Gili Trawangan', category: 'Alam', city: 'Lombok Utara, NTB', rating: 4.8, reviews: 612, price: 20000, priceLabel: 'Rp20.000' },
    { id: 19, name: 'Pantai Pink Lombok', category: 'Alam', city: 'Lombok Timur, NTB', rating: 4.7, reviews: 289, price: 15000, priceLabel: 'Rp15.000' },
    { id: 20, name: 'Gunung Rinjani', category: 'Alam', city: 'Lombok Timur, NTB', rating: 4.9, reviews: 356, price: 150000, priceLabel: 'Rp150.000' },
  ],
  Papua: [
    { id: 7, name: 'Raja Ampat', category: 'Alam', city: 'Raja Ampat, Papua Barat', rating: 4.9, reviews: 670, price: 1000000, priceLabel: 'Rp1.000.000' },
    { id: 21, name: 'Danau Sentani', category: 'Alam', city: 'Jayapura, Papua', rating: 4.6, reviews: 143, price: 25000, priceLabel: 'Rp25.000' },
    { id: 22, name: 'Pasar Bawah Jayapura', category: 'Kuliner', city: 'Jayapura, Papua', rating: 4.3, reviews: 87, price: 0, priceLabel: 'Gratis' },
  ],
};

export const popularDestinations = allDestinations.slice(0, 6);

export const landingDestinations = [
  allDestinations[0],
  allDestinations[1],
  allDestinations[2],
  allDestinations[3],
  allDestinations[4],
  allDestinations[5],
];

export const initialFavorites = [
  { id: 1, name: 'Kawah Ijen', category: 'Destinasi', city: 'Banyuwangi, Jawa Timur', rating: 4.8, reviews: 412, priceLabel: 'Rp75.000' },
  { id: 3, name: 'Villa Ubud Retreat', category: 'Penginapan', city: 'Ubud, Bali', rating: 4.9, reviews: 156, priceLabel: 'Rp450k-900k' },
  { id: 4, name: 'Candi Borobudur', category: 'Budaya', city: 'Magelang, Jawa Tengah', rating: 4.9, reviews: 890, priceLabel: 'Rp50.000' },
  { id: 2, name: 'Nasi Padang Sari Bundo', category: 'Kuliner', city: 'Padang, Sumatera Barat', rating: 4.6, reviews: 301, priceLabel: 'Rp25k-50k' },
  { id: 5, name: 'Danau Toba', category: 'Destinasi', city: 'Samosir, Sumatera Utara', rating: 4.7, reviews: 523, priceLabel: 'Gratis' },
  { id: 7, name: 'Raja Ampat', category: 'Destinasi', city: 'Raja Ampat, Papua Barat', rating: 4.9, reviews: 670, priceLabel: 'Rp1.000.000' },
  { id: 8, name: 'Sate Klathak Pak Pong', category: 'Kuliner', city: 'Bantul, Yogyakarta', rating: 4.7, reviews: 245, priceLabel: 'Rp20k-40k' },
  { id: 9, name: 'Green Hotel Bandung', category: 'Penginapan', city: 'Bandung, Jawa Barat', rating: 4.6, reviews: 98, priceLabel: 'Rp300k-600k' },
  { id: 10, name: 'Tanah Lot', category: 'Budaya', city: 'Tabanan, Bali', rating: 4.7, reviews: 512, priceLabel: 'Rp60.000' },
  { id: 12, name: 'Gili Trawangan', category: 'Destinasi', city: 'Lombok Utara, NTB', rating: 4.8, reviews: 612, priceLabel: 'Rp20.000' },
  { id: 13, name: 'Bunaken', category: 'Destinasi', city: 'Manado, Sulawesi Utara', rating: 4.9, reviews: 445, priceLabel: 'Rp150.000' },
  { id: 14, name: 'Tana Toraja', category: 'Budaya', city: 'Toraja, Sulawesi Selatan', rating: 4.8, reviews: 276, priceLabel: 'Rp40.000' },
];
