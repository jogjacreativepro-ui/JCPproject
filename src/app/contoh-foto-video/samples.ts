import { DEFAULT_CTA_BG_URL, DEFAULT_HERO_BG_URL, studioMediaUrl } from '../../lib/supabase/media'

export type WorkSample = {
  slug: string
  label: string
  title: string
  description: string
  context: string
  details: { title: string; description: string; tags: string[] }[]
  facts: { label: string; value: string }[]
  gallery: { src: string; alt: string; caption: string }[]
  src: string
  alt: string
}

const stockPhoto = (path: string, alt: string, caption: string) => ({
  src: `https://images.unsplash.com/${path}?auto=format&fit=crop&w=1200&q=85`,
  alt,
  caption,
})

export const workSamples: WorkSample[] = [
  {
    slug: 'visual-produk',
    label: 'Visual produk',
    title: 'Foto untuk katalog dan promosi',
    description: 'Visual produk dengan komposisi yang mendukung karakter dan kebutuhan publikasi brand.',
    context: 'Visual produk dirancang agar bentuk, material, dan detail mudah dikenali. Pendekatan pencahayaan dan styling mengikuti karakter produk serta kebutuhan publikasinya.',
    details: [
      { title: 'Komposisi produk', description: 'Sudut pengambilan dan detail dipilih untuk menampilkan fungsi serta kualitas produk dengan jelas.', tags: ['Product hero', 'Detail macro', 'Catalog framing'] },
      { title: 'Format digital dan katalog', description: 'File akhir disiapkan mengikuti kebutuhan crop dan spesifikasi kanal yang akan digunakan.', tags: ['E-commerce', 'Social format', 'High-resolution'] },
      { title: 'Set dan styling', description: 'Latar, properti, dan styling ditentukan berdasarkan karakter visual brand.', tags: ['Studio setup', 'Props styling', 'Color consistency'] },
    ],
    facts: [{ label: 'Format', value: 'Katalog & digital' }, { label: 'Gaya', value: 'Studio / lifestyle' }, { label: 'Hasil', value: 'High-resolution' }],
    gallery: [
      stockPhoto('photo-1523275335684-37898b6baf30', 'Foto produk jam tangan minimalis dengan pencahayaan studio bersih', 'Jam tangan minimalis'),
      stockPhoto('photo-1556228720-195a672e8a03', 'Detail kemasan skincare dan tekstur krim di permukaan putih', 'Tekstur produk skincare'),
      stockPhoto('photo-1458819714733-e5ab3d536722', 'Komposisi top-down cangkir dan piring keramik minimalis', 'Flatlay produk keramik'),
      stockPhoto('photo-1514569369508-d2a48d3a423c', 'Botol parfum merah sebagai objek foto produk komersial', 'Foto produk parfum'),
      stockPhoto('photo-1643797517714-a273548abc3c', 'Botol parfum gelap dengan penataan properti kain dramatis', 'Styling produk gelap'),
      stockPhoto('photo-1676951448427-81be1ed4530e', 'Botol parfum kaca dengan pencahayaan studio simetris', 'Komposisi botol kaca'),
    ],
    src: studioMediaUrl('services/foto-produk.jpg'),
    alt: 'Botol serum kaca amber di atas alas kayu dengan bayangan daun hangat',
  },
  {
    slug: 'dokumentasi-event',
    label: 'Dokumentasi event',
    title: 'Momen acara dalam cerita visual',
    description: 'Dokumentasi suasana, rangkaian kegiatan, dan momen penting sebuah acara.',
    context: 'Dokumentasi acara menangkap suasana, interaksi, dan momen penting tanpa mengganggu jalannya kegiatan. Hasilnya disiapkan agar mudah dibagikan kepada peserta maupun audiens brand.',
    details: [
      { title: 'Momen utama dan suasana acara', description: 'Rundown menjadi panduan liputan agar momen penting dan interaksi peserta terabadikan.', tags: ['Rundown review', 'Key moment coverage', 'Guest candid'] },
      { title: 'Output untuk publikasi', description: 'Pilihan foto dan highlight video dapat disesuaikan untuk laporan, media sosial, dan publikasi pasca acara.', tags: ['Same-day edit', 'Social highlights', 'Web gallery'] },
      { title: 'Kru menyesuaikan skala acara', description: 'Jumlah titik liputan dan personel disesuaikan dengan venue, jadwal, dan kebutuhan dokumentasi.', tags: ['Multi-camera', 'Stage coverage', 'Mobile crew'] },
    ],
    facts: [{ label: 'Liputan', value: 'Multi-momen' }, { label: 'Format', value: 'Foto & video' }, { label: 'Hasil', value: 'Siap dibagikan' }],
    gallery: [
      { src: studioMediaUrl('services/foto-video-event.jpg'), alt: 'Penonton menyaksikan panggung acara dengan latar cahaya bokeh hangat', caption: 'Atmosfer panggung dan audiens' },
      stockPhoto('photo-1470229722913-7c0e2dbbafd3', 'Panggung dengan sorot lampu di hadapan kerumunan penonton', 'Tata lampu panggung konser'),
      stockPhoto('photo-1501281668745-f7f57925c3b4', 'Suasana antusiasme audiens dari dekat panggung acara live', 'Momen interaksi penonton'),
      stockPhoto('photo-1575029645663-d8faa1ac2880', 'Peserta berkumpul dalam acara seminar dengan tata ruang rapi', 'Liputan seminar dan konferensi'),
      stockPhoto('photo-1773829020694-413e879d2957', 'Pembicara menyampaikan materi di hadapan peserta auditorium', 'Presentasi di auditorium'),
      stockPhoto('photo-1606744038221-5e0fa1c68fe6', 'Pembicara tampil di panggung dengan pencahayaan panggung tematik', 'Dokumentasi pembicara panggung'),
    ],
    src: studioMediaUrl('references/harga-event-confetti.jpg'),
    alt: 'Suasana kemeriahan panggung dan penonton saat dokumentasi acara',
  },
  {
    slug: 'portrait-editorial',
    label: 'Portrait editorial',
    title: 'Portrait dengan karakter',
    description: 'Pendekatan portrait untuk personal branding, editorial, dan profil profesional.',
    context: 'Pendekatan portrait untuk personal branding, editorial, dan profil profesional. Gaya, lokasi, dan kebutuhan hasil akhir dibahas bersama sebelum produksi agar sesuai dengan brief dan kanal publikasi.',
    details: [
      { title: 'Konsep dan arahan visual', description: 'Setiap sesi dimulai dari karakter yang ingin ditampilkan. Moodboard, pilihan wardrobe, dan arahan pose dirancang untuk menjaga hasil tetap autentik.', tags: ['Moodboard review', 'Pose coaching', 'Lighting design'] },
      { title: 'Format foto dan video', description: 'Format hasil menyesuaikan kanal publikasi, dari portrait profesional hingga materi editorial untuk media digital.', tags: ['Portrait high-res', 'Social crop 4:5 & 1:1', 'Web compressed delivery'] },
      { title: 'Lokasi serta kebutuhan produksi', description: 'Sesi dapat dilakukan di studio, kantor, maupun lokasi pilihan dengan pencahayaan dan set yang disiapkan sesuai konsep.', tags: ['Studio Yogyakarta', 'Mobile studio kit', 'Pengarahan lokasi'] },
    ],
    facts: [{ label: 'Standar', value: 'Medium Format 4K/8K' }, { label: 'Lighting', value: 'High-Fashion Studio Setup' }, { label: 'Color grade', value: 'Editorial Color Chemistry' }],
    gallery: [
      stockPhoto('photo-1506863530036-1efeddceb993', 'Potret monokrom seorang perempuan mengenakan kalung', 'Potret monokrom'),
      stockPhoto('photo-1786878966640-c3133c9a00a3', 'Seseorang berambut panjang dan berkacamata menghadap kamera', 'Portrait dengan kacamata'),
      stockPhoto('photo-1568038479111-87bf80659645', 'Close-up seseorang dengan rambut pirang', 'Potret close-up'),
      stockPhoto('photo-1684598273417-2d07e1429a6c', 'Potret hitam putih seorang perempuan dengan mata terpejam', 'Potret dengan mata terpejam'),
      stockPhoto('flagged/photo-1555604858-34f65cfdc1db', 'Potret fotografi monokrom seorang perempuan', 'Portrait hitam putih'),
      stockPhoto('photo-1532074205216-d0e1f4b87368', 'Perempuan mengenakan atasan hitam dalam sesi portrait', 'Portrait dengan atasan hitam'),
    ],
    src: studioMediaUrl('references/portrait-editorial.jpg'),
    alt: 'Portrait editorial dengan pencahayaan natural',
  },
  {
    slug: 'brand-lifestyle',
    label: 'Brand & lifestyle',
    title: 'Cerita lifestyle yang dekat dengan brand',
    description: 'Eksplorasi visual brand yang memadukan produk, interaksi, dan suasana keseharian untuk kanal digital.',
    context: 'Konten brand dan lifestyle menghadirkan produk di tengah aktivitas serta suasana nyata agar terasa dekat dengan keseharian audiens. Gaya visual, pemilihan talent, dan format materi disesuaikan dengan karakter brand serta kanal digital Anda.',
    details: [
      { title: 'Cerita visual dan suasana lifestyle', description: 'Moodboard, lokasi, dan arahan interaksi talent disusun agar produk terlihat alami sekaligus memperkuat citra brand.', tags: ['Moodboard & tone', 'Lifestyle storytelling', 'Talent direction'] },
      { title: 'Format konten lintas kanal digital', description: 'Materi foto dan video pendek diadaptasi agar siap tayang untuk media sosial, halaman campaign, dan kebutuhan iklan digital.', tags: ['Campaign stills', 'Short-form video', 'Multi-ratio format'] },
      { title: 'Set, properti, dan koordinasi produksi', description: 'Pemilihan lokasi, wardrobe, dan properti pendukung disiapkan sejak pra-produksi agar hasil di tiap sesi konsisten.', tags: ['Location & set', 'Wardrobe styling', 'Props curation'] },
    ],
    facts: [{ label: 'Pendekatan', value: 'Story & lifestyle' }, { label: 'Format', value: 'Foto & reels' }, { label: 'Distribusi', value: 'Sosial & campaign' }],
    gallery: [
      { src: studioMediaUrl('samples/brand-lifestyle-cafe.jpg'), alt: 'Talent menikmati kopi di kafe berjendela kayu dengan cahaya pagi', caption: 'Gaya hidup kafe urban' },
      { src: studioMediaUrl('samples/brand-lifestyle-skincare.jpg'), alt: 'Sesi lifestyle perawatan kulit dengan nuansa cahaya pagi natural', caption: 'Rutinitas perawatan diri' },
      { src: studioMediaUrl('samples/brand-lifestyle-craft.jpg'), alt: 'Proses pengerjaan keramik di studio untuk narasi autentik brand', caption: 'Cerita pengrajin lokal' },
      stockPhoto('photo-1758613655198-4ec323049b01', 'Model berpose dalam pemotretan lookbook busana di studio', 'Lookbook fesyen studio'),
      { src: studioMediaUrl('social/ClBFxaIAgmv.webp'), alt: 'Sajian visual bernuansa hangat di ruang interior bernilai cerita', caption: 'Atmosfer interior klasik' },
      { src: studioMediaUrl('services/company-profile-visual-digital.jpg'), alt: 'Kolaborasi dan presentasi konsep visual brand bersama tim', caption: 'Keseharian tim kreatif brand' },
    ],
    src: studioMediaUrl('services/brand-lifestyle.jpg'),
    alt: 'Dua model dalam sesi editorial fesyen untuk visual brand dan lifestyle',
  },
  {
    slug: 'produksi-komersial',
    label: 'Produksi komersial',
    title: 'Konten kampanye dan iklan',
    description: 'Persiapan visual untuk materi promosi dan kampanye di kanal digital.',
    context: 'Konten komersial menghubungkan pesan brand dengan visual yang mudah diingat. Setiap elemen produksi diarahkan berdasarkan tujuan kampanye dan format penayangannya.',
    details: [
      { title: 'Konsep kampanye', description: 'Brief diterjemahkan menjadi arah kreatif, treatment, dan kebutuhan produksi yang terukur.', tags: ['Creative direction', 'Campaign treatment', 'Storyboard'] },
      { title: 'Versi tayang yang fleksibel', description: 'Satu produksi dapat menghasilkan beberapa versi materi untuk kanal dan durasi yang berbeda.', tags: ['Hero film', 'Short-form edit', 'Multi-ratio delivery'] },
      { title: 'Dukungan tim produksi', description: 'Kru, talent, dan lokasi disesuaikan agar visual kampanye konsisten dengan brand.', tags: ['Production crew', 'Talent direction', 'Location scouting'] },
    ],
    facts: [{ label: 'Tujuan', value: 'Brand campaign' }, { label: 'Format', value: 'Film & stills' }, { label: 'Distribusi', value: 'Digital / TVC' }],
    gallery: [
      stockPhoto('photo-1632187989763-c9c620420b4d', 'Kru kamera dan penata cahaya menyiapkan set syuting komersial', 'Set produksi iklan studio'),
      stockPhoto('photo-1790443756221-203fa7cabe8f', 'Visual kampanye produk perawatan kulit dalam format billboard', 'Kampanye media luar ruang'),
      stockPhoto('photo-1612130536441-95ece5dcbb86', 'Pengambilan materi visual berformat vertikal dan digital campaign', 'Produksi konten kampanye digital'),
      stockPhoto('photo-1566856528816-1be8611c8585', 'Detail kamera produksi beresolusi tinggi untuk kebutuhan komersial', 'Perangkat lensa sinema iklan'),
      stockPhoto('photo-1695014192203-291edf9e4842', 'Sutradara dan penata kamera memeriksa komposisi adegan iklan', 'Koordinasi kru di lokasi syuting'),
      { src: DEFAULT_CTA_BG_URL, alt: 'Meja penyuntingan dan koper kamera siap menuntaskan materi iklan', caption: 'Ruang review & finishing kampanye' },
    ],
    src: studioMediaUrl('services/komersial-iklan.jpg'),
    alt: 'Kru produksi dan operator kamera sinema di set studio komersial dengan pencahayaan terarah',
  },
  {
    slug: 'produksi-video',
    label: 'Produksi video',
    title: 'Produksi video brand',
    description: 'Materi video yang disiapkan untuk memperkenalkan produk, layanan, atau perusahaan.',
    context: 'Produksi video merangkum karakter brand dalam cerita yang mudah diikuti. Gagasan, ritme, dan format tayang disesuaikan dengan audiens serta kanal distribusi.',
    details: [
      { title: 'Cerita dan arahan produksi', description: 'Kami menyusun brief menjadi konsep, treatment, dan alur visual yang jelas sebelum pengambilan gambar.', tags: ['Creative treatment', 'Storyboard', 'Production planning'] },
      { title: 'Format untuk setiap kanal', description: 'Materi utama dapat diturunkan menjadi potongan pendek sesuai kebutuhan website, presentasi, dan media sosial.', tags: ['Master video', 'Social cutdown', 'Subtitle'] },
      { title: 'Tim dan perlengkapan', description: 'Komposisi kru dan perlengkapan mengikuti skala produksi dan kebutuhan gambar.', tags: ['Camera crew', 'Lighting setup', 'Audio recording'] },
    ],
    facts: [{ label: 'Format', value: 'Video campaign' }, { label: 'Produksi', value: 'Kru profesional' }, { label: 'Distribusi', value: 'Multi-kanal' }],
    gallery: [
      stockPhoto('photo-1485846234645-a62644f84728', 'Papan clapperboard siap sebelum adegan pengambilan gambar dimulai', 'Persiapan pengambilan gambar'),
      stockPhoto('photo-1497015289639-54688650d173', 'Pengambilan adegan wawancara narasumber dengan latar ruang kerja', 'Sesi wawancara profil'),
      stockPhoto('photo-1612544409025-e1f6a56c1152', 'Kru kamera dan tata lampu menggarap adegan video di soundstage', 'Produksi di panggung studio'),
      stockPhoto('photo-1490971688337-f2c79913ea7d', 'Videografer mengarahkan rig kamera saat pengambilan gambar utama', 'Pengoperasian kamera cinema'),
      stockPhoto('photo-1492619375914-88005aa9e8fb', 'Layar penyuntingan video dan timeline untuk penyelarasan warna', 'Pasca-produksi dan color grading'),
      stockPhoto('photo-1696332415657-9fbe802a8875', 'Tim produksi mempersiapkan pergerakan kamera di set pengambilan video', 'Kolaborasi tim produksi video'),
    ],
    src: DEFAULT_HERO_BG_URL,
    alt: 'Pengambilan gambar produksi video brand di set studio dengan pencahayaan hangat',
  },
]
