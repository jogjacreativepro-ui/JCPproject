import { studioMediaUrl } from '../../lib/supabase/media'

export type PricePackage = {
  tier: string
  name: string
  price?: string
  priceNote?: string
  badge?: string
  description: string
  features: string[]
  action: string
}

export type PriceCategory = {
  slug: string
  name: string
  eyebrow: string
  summary: string
  description: string
  factors: { title: string; description: string; tag: string }[]
  facts: { label: string; value: string }[]
  packages: PricePackage[]
  image: string
  imageAlt: string
}

export const priceCategories: PriceCategory[] = [
  {
    slug: 'foto-produk',
    name: 'Harga Foto Produk',
    eyebrow: 'Foto produk dan katalog',
    summary: 'Penawaran foto produk disesuaikan dengan jumlah produk, konsep visual, dan format penggunaan.',
    description: 'Kami membahas kebutuhan katalog, e-commerce, atau materi promosi terlebih dahulu agar jumlah foto, pendekatan visual, dan hasil akhir sesuai dengan kebutuhan brand.',
    factors: [
      { title: 'Jumlah dan variasi produk', description: 'Jumlah SKU, variasi warna, dan detail yang perlu ditampilkan menentukan waktu set dan jumlah foto akhir.', tag: 'Volume produk' },
      { title: 'Konsep, set, dan latar foto', description: 'Arah visual dapat menggunakan set sederhana atau tata artistik khusus sesuai karakter brand.', tag: 'Konsep' },
      { title: 'Talent atau properti pendukung', description: 'Kebutuhan model, food stylist, properti, dan set tambahan dibahas sejak perencanaan produksi.', tag: 'Tim & properti' },
      { title: 'Jumlah foto dan format publikasi', description: 'Format katalog, marketplace, media sosial, dan iklan memiliki spesifikasi serta kebutuhan crop yang berbeda.', tag: 'Hasil akhir' },
    ],
    facts: [{ label: 'Format', value: 'Katalog & campaign' }, { label: 'Gaya', value: 'Studio / lifestyle' }, { label: 'Hasil', value: 'Siap publikasi' }],
    packages: [
      {
        tier: 'Tier 01',
        name: 'Essential Catalog',
        price: 'Mulai Rp 1.500.000',
        priceNote: 'Estimasi paket katalog inti',
        description: 'Visual katalog yang rapi untuk lini produk inti.',
        features: ['Satu konsep latar', 'Foto katalog pilihan', 'Retouch dasar', 'File digital resolusi tinggi'],
        action: 'Minta estimasi biaya',
      },
      {
        tier: 'Tier 02',
        name: 'Brand Collection',
        price: 'Mulai Rp 3.500.000',
        priceNote: 'Estimasi beberapa setup visual',
        badge: 'Paling direkomendasikan',
        description: 'Ragam visual produk untuk katalog dan kanal promosi brand.',
        features: ['Beberapa setup visual', 'Foto detail dan lifestyle', 'Art direction produksi', 'Format untuk kanal digital'],
        action: 'Pilih cakupan ini',
      },
      {
        tier: 'Tier 03',
        name: 'Campaign Production',
        price: 'Mulai Rp 7.500.000',
        priceNote: 'Estimasi produksi penuh & talent',
        description: 'Produksi kampanye lengkap dengan set, talent, dan aset yang lebih beragam.',
        features: ['Konsep visual campaign', 'Talent dan properti sesuai brief', 'Foto hero dan variasi konten', 'Aset untuk beberapa kanal'],
        action: 'Diskusikan proyek besar',
      },
    ],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Jam tangan sebagai contoh fotografi produk',
  },
  {
    slug: 'dokumentasi-event',
    name: 'Harga Produksi Event',
    eyebrow: 'Foto dan video event',
    summary: 'Ruang lingkup dokumentasi acara menyesuaikan durasi, lokasi, dan kebutuhan hasil akhir.',
    description: 'Setiap acara memiliki susunan momen dan kebutuhan publikasi yang berbeda. Kami menyusun penawaran setelah memahami rundown, cakupan dokumentasi, dan format materi yang dibutuhkan.',
    factors: [
      { title: 'Durasi dan jadwal acara', description: 'Cakupan produksi disesuaikan dengan rangkaian acara, dari persiapan hingga momen penutup. Jadwal panjang dapat memerlukan pergantian kru.', tag: 'Waktu produksi' },
      { title: 'Jumlah kru dan operator kamera', description: 'Kebutuhan fotografer, videografer, dan operator kamera ditentukan oleh ukuran area dan momen yang perlu direkam bersamaan.', tag: 'Personel' },
      { title: 'Lokasi serta kebutuhan perjalanan', description: 'Akses lokasi, jarak tempuh, dan kebutuhan akomodasi membantu kami menyusun rencana produksi yang realistis.', tag: 'Lokasi' },
      { title: 'Pilihan foto, video, dan hasil akhir', description: 'Pilih dokumentasi foto, highlight video, atau keduanya. Format dan durasi hasil mengikuti kanal publikasi Anda.', tag: 'Hasil akhir' },
    ],
    facts: [{ label: 'Format', value: 'Foto & video' }, { label: 'Tim', value: 'Multi-kamera' }, { label: 'Hasil', value: 'Siap publikasi' }],
    packages: [
      {
        tier: 'Tier 01',
        name: 'Essential Event',
        price: 'Mulai Rp 2.500.000',
        priceNote: 'Estimasi liputan ringkas 1 lokasi',
        description: 'Cakupan inti untuk acara dengan satu lokasi dan rangkaian yang ringkas.',
        features: ['Fotografer atau videografer', 'Dokumentasi momen utama', 'Galeri digital hasil akhir'],
        action: 'Minta estimasi biaya',
      },
      {
        tier: 'Tier 02',
        name: 'Comprehensive Coverage',
        price: 'Mulai Rp 5.500.000',
        priceNote: 'Estimasi foto & video highlight',
        badge: 'Paling direkomendasikan',
        description: 'Dokumentasi menyeluruh untuk rangkaian acara dan kebutuhan publikasi.',
        features: ['Fotografi dan sinematografi', 'Liputan beberapa sesi acara', 'Video highlight dan foto pilihan', 'Pengiriman file digital'],
        action: 'Pilih cakupan ini',
      },
      {
        tier: 'Tier 03',
        name: 'Festival & Commercial',
        price: 'Mulai Rp 12.000.000',
        priceNote: 'Estimasi multi-kamera & tim penuh',
        description: 'Produksi skala besar dengan beberapa titik liputan dan kebutuhan output khusus.',
        features: ['Multi-kamera dan kru tambahan', 'Liputan beberapa area', 'Format hasil untuk berbagai kanal', 'Koordinasi produksi khusus'],
        action: 'Diskusikan proyek besar',
      },
    ],
    image: studioMediaUrl('references/harga-event-confetti.jpg'),
    imageAlt: 'Panggung acara dengan pencahayaan warna-warni',
  },
  {
    slug: 'portrait-corporate',
    name: 'Harga Portrait & Corporate',
    eyebrow: 'Portrait profesional dan tim',
    summary: 'Penawaran sesi portrait menyesuaikan jumlah subjek, konsep pencahayaan, lokasi, dan kebutuhan retouch.',
    description: 'Kami menyusun kebutuhan pemotretan portrait individu, eksekutif, maupun tim perusahaan agar hasil konsisten dengan karakter personal maupun citra perusahaan.',
    factors: [
      { title: 'Jumlah individu atau anggota tim', description: 'Jumlah peserta, variasi pose, dan kebutuhan foto grup menentukan durasi sesi serta persiapan di lokasi.', tag: 'Jumlah subjek' },
      { title: 'Konsep latar dan pencahayaan', description: 'Pemotretan dapat memakai backdrop studio bersih, pencahayaan editorial, atau suasana ruang kerja perusahaan.', tag: 'Konsep' },
      { title: 'Lokasi pemotretan dan setup alat', description: 'Sesi bisa dilaksanakan di studio Yogyakarta atau membawa mobile studio kit langsung ke kantor Anda.', tag: 'Lokasi' },
      { title: 'Jumlah foto final dan tingkat retouch', description: 'Hasil disiapkan dalam ukuran resolusi tinggi serta format crop siap pakai untuk website, LinkedIn, dan publikasi.', tag: 'Hasil akhir' },
    ],
    facts: [{ label: 'Format', value: 'Headshot & tim' }, { label: 'Setup', value: 'Studio / kantor' }, { label: 'Hasil', value: 'Siap publikasi' }],
    packages: [
      {
        tier: 'Tier 01',
        name: 'Personal Portrait',
        price: 'Mulai Rp 1.250.000',
        priceNote: 'Estimasi sesi individu studio / on-site',
        description: 'Sesi portrait individu untuk kebutuhan profil profesional, editorial, dan personal branding.',
        features: ['Sesi studio atau satu lokasi', 'Arahan pose dan pencahayaan', 'Seleksi foto terbaik', 'Retouch natural resolusi tinggi'],
        action: 'Minta estimasi biaya',
      },
      {
        tier: 'Tier 02',
        name: 'Executive & Team',
        price: 'Mulai Rp 3.500.000',
        priceNote: 'Estimasi tim & setup pencahayaan',
        badge: 'Paling direkomendasikan',
        description: 'Pemotretan pimpinan dan anggota tim dengan tampilan seragam untuk profil perusahaan.',
        features: ['Mobile studio kit di kantor atau studio', 'Portrait individu dan foto tim', 'Arahan ekspresi dan komposisi', 'File siap website dan media sosial'],
        action: 'Pilih cakupan ini',
      },
      {
        tier: 'Tier 03',
        name: 'Corporate Visual Kit',
        price: 'Mulai Rp 7.000.000',
        priceNote: 'Estimasi dokumentasi multi-divisi',
        description: 'Dokumentasi portrait menyeluruh beserta foto aktivitas kerja untuk materi komunikasi perusahaan.',
        features: ['Beberapa sesi atau divisi tim', 'Portrait eksekutif dan lingkungan kerja', 'Art direction konsisten antar divisi', 'Paket aset untuk berbagai kanal'],
        action: 'Diskusikan proyek besar',
      },
    ],
    image: studioMediaUrl('services/portrait-corporate.jpg'),
    imageAlt: 'Portrait eksekutif profesional dalam blazer abu-abu di samping dinding oranye terakota',
  },
  {
    slug: 'brand-lifestyle',
    name: 'Harga Brand & Lifestyle',
    eyebrow: 'Cerita visual brand',
    summary: 'Ruang lingkup produksi brand dan lifestyle menyesuaikan konsep cerita, talent, lokasi, dan variasi konten.',
    description: 'Setiap brand memiliki gaya komunikasi yang berbeda. Kami merencanakan foto dan video lifestyle berdasarkan target audiens, suasana yang ingin dibangun, dan kanal publikasi Anda.',
    factors: [
      { title: 'Konsep cerita dan moodboard visual', description: 'Arah visual, tone warna, dan pendekatan storytelling disesuaikan dengan identitas serta pesan utama brand.', tag: 'Konsep' },
      { title: 'Kebutuhan talent, model, dan properti', description: 'Jumlah talent, wardrobe, serta properti set menentukan persiapan pra-produksi dan koordinasi di lokasi.', tag: 'Tim & properti' },
      { title: 'Lokasi dan durasi pengambilan gambar', description: 'Pengambilan konten dapat berlangsung di satu lokasi terfokus atau beberapa latar suasana yang berbeda.', tag: 'Produksi' },
      { title: 'Variasi foto dan video pendek', description: 'Paket hasil dapat mencakup seri foto lifestyle, video pendek vertikal, dan versi adaptasi untuk kampanye digital.', tag: 'Deliverables' },
    ],
    facts: [{ label: 'Format', value: 'Foto & reels' }, { label: 'Pendekatan', value: 'Lifestyle story' }, { label: 'Hasil', value: 'Siap campaign' }],
    packages: [
      {
        tier: 'Tier 01',
        name: 'Lifestyle Starter',
        price: 'Mulai Rp 3.000.000',
        priceNote: 'Estimasi konten produk & suasana',
        description: 'Produksi konten visual ringkas untuk memperkenalkan produk dalam suasana keseharian.',
        features: ['Satu konsep suasana', 'Foto produk dalam penggunaan', 'Video pendek vertikal pilihan', 'Aset siap unggah media sosial'],
        action: 'Minta estimasi biaya',
      },
      {
        tier: 'Tier 02',
        name: 'Brand Story Campaign',
        price: 'Mulai Rp 6.500.000',
        priceNote: 'Estimasi campaign foto & reels',
        badge: 'Paling direkomendasikan',
        description: 'Produksi foto dan video lifestyle terarah untuk peluncuran koleksi atau kampanye digital.',
        features: ['Pengembangan moodboard dan konsep', 'Koordinasi talent dan properti', 'Foto campaign dan video highlight', 'Adaptasi rasio untuk kanal digital'],
        action: 'Pilih cakupan ini',
      },
      {
        tier: 'Tier 03',
        name: 'Seasonal Visual Suite',
        price: 'Mulai Rp 12.500.000',
        priceNote: 'Estimasi produksi multi-set',
        description: 'Produksi menyeluruh dengan beberapa set dan suasana untuk kebutuhan konten berkelanjutan.',
        features: ['Beberapa lokasi atau set studio', 'Art direction dan styling penuh', 'Paket foto hero dan seri reels', 'Aset visual jangka panjang brand'],
        action: 'Diskusikan proyek besar',
      },
    ],
    image: studioMediaUrl('services/brand-lifestyle.jpg'),
    imageAlt: 'Dua model dalam sesi editorial fesyen untuk visual brand dan lifestyle',
  },
  {
    slug: 'komersial-iklan',
    name: 'Harga Komersial & Iklan',
    eyebrow: 'Produksi iklan komersial',
    summary: 'Estimasi produksi iklan ditentukan oleh kompleksitas naskah, skala kru, set produksi, dan versi penayangan.',
    description: 'Dari iklan digital hingga kampanye peluncuran skala besar, kami menyusun penawaran setelah memetakan kebutuhan kreatif, teknis kamera, talent, dan target distribusi.',
    factors: [
      { title: 'Konsep kreatif, naskah, dan storyboard', description: 'Tingkat riset kreatif, penyusunan naskah, dan perencanaan visual diselaraskan dengan tujuan kampanye.', tag: 'Pra-produksi' },
      { title: 'Skala kru, kamera sinema, dan tata cahaya', description: 'Kebutuhan peralatan sinema, tim artistik, dan personel teknis menyesuaikan kompleksitas adegan iklan.', tag: 'Skala produksi' },
      { title: 'Lokasi syuting dan durasi hari produksi', description: 'Jumlah lokasi, kebutuhan perizinan, serta hari pengambilan gambar memengaruhi rencana kerja tim.', tag: 'Produksi' },
      { title: 'Versi master video, cutdown, dan stills', description: 'Hasil akhir dapat disiapkan untuk master tayang utama, potongan pendek media sosial, serta foto kampanye.', tag: 'Deliverables' },
    ],
    facts: [{ label: 'Format', value: 'TVC & digital ads' }, { label: 'Kru', value: 'Full production' }, { label: 'Output', value: 'Master & cutdown' }],
    packages: [
      {
        tier: 'Tier 01',
        name: 'Digital Commercial',
        price: 'Mulai Rp 7.500.000',
        priceNote: 'Estimasi iklan digital 1 hari produksi',
        description: 'Produksi video iklan ringkas dan materi promosi untuk kampanye produk di platform digital.',
        features: ['Concept treatment terarah', 'Satu hari produksi fokus', 'Video iklan utama dan versi singkat', 'Color grading dan audio mixing'],
        action: 'Minta estimasi biaya',
      },
      {
        tier: 'Tier 02',
        name: 'Brand Launch Ads',
        price: 'Mulai Rp 15.000.000',
        priceNote: 'Estimasi naskah, talent & set artistik',
        badge: 'Paling direkomendasikan',
        description: 'Produksi iklan komersial lengkap dengan tata artistik, talent, dan paket materi kampanye.',
        features: ['Naskah dan storyboard lengkap', 'Set artistik, lighting, dan talent', 'Video hero dan beberapa cutdown', 'Foto kampanye pendukung'],
        action: 'Pilih cakupan ini',
      },
      {
        tier: 'Tier 03',
        name: 'Full TVC & Campaign',
        price: 'Sesuai brief',
        priceNote: 'Penawaran khusus produksi skala penuh',
        description: 'Produksi iklan berskala penuh untuk peluncuran besar dan penayangan lintas kanal.',
        features: ['Pra-produksi dan scouting menyeluruh', 'Kamera sinema dan kru penuh', 'Multi-lokasi atau multi-hari syuting', 'Master tayang TVC, digital, dan cetak'],
        action: 'Diskusikan proyek besar',
      },
    ],
    image: studioMediaUrl('services/komersial-iklan.jpg'),
    imageAlt: 'Kru produksi dan operator kamera sinema di set studio bata dengan lampu sorot hangat',
  },
  {
    slug: 'company-profile',
    name: 'Harga Company Profile',
    eyebrow: 'Video profil perusahaan',
    summary: 'Biaya produksi profil perusahaan ditentukan oleh konsep cerita, lokasi, durasi, dan kebutuhan versi video.',
    description: 'Ruang lingkup dapat mencakup perencanaan cerita, pengambilan gambar, dan penyuntingan. Detail pekerjaan disesuaikan dengan pesan perusahaan dan kanal publikasi.',
    factors: [
      { title: 'Konsep dan kebutuhan pra-produksi', description: 'Riset, naskah, wawancara, dan perencanaan visual disesuaikan dengan pesan perusahaan.', tag: 'Pra-produksi' },
      { title: 'Lokasi dan hari pengambilan gambar', description: 'Jumlah fasilitas, lokasi, dan jadwal narasumber menentukan kebutuhan hari produksi.', tag: 'Produksi' },
      { title: 'Durasi serta format video akhir', description: 'Video utama, versi pendek, subtitle, dan format vertikal dapat disiapkan sesuai kanal.', tag: 'Deliverables' },
      { title: 'Foto pendukung atau versi tambahan', description: 'Foto tim, fasilitas, dan versi bahasa lain dapat dimasukkan ke ruang lingkup proyek.', tag: 'Tambahan' },
    ],
    facts: [{ label: 'Format', value: 'Company profile' }, { label: 'Cakupan', value: 'End-to-end' }, { label: 'Hasil', value: 'Multi-kanal' }],
    packages: [
      {
        tier: 'Tier 01',
        name: 'Core Profile',
        price: 'Mulai Rp 5.000.000',
        priceNote: 'Estimasi video profil 1 hari syuting',
        description: 'Video profil inti untuk kebutuhan perkenalan perusahaan.',
        features: ['Perencanaan cerita', 'Satu hari produksi', 'Video utama hasil suntingan', 'File digital siap presentasi'],
        action: 'Minta estimasi biaya',
      },
      {
        tier: 'Tier 02',
        name: 'Corporate Story',
        price: 'Mulai Rp 10.000.000',
        priceNote: 'Estimasi multi-lokasi & narasumber',
        badge: 'Paling direkomendasikan',
        description: 'Cerita perusahaan yang lebih lengkap dengan beberapa narasumber dan lokasi.',
        features: ['Riset dan arahan cerita', 'Beberapa lokasi dan narasumber', 'Video utama dan versi singkat', 'Foto pendukung terpilih'],
        action: 'Pilih cakupan ini',
      },
      {
        tier: 'Tier 03',
        name: 'Visual Ecosystem',
        price: 'Mulai Rp 18.000.000',
        priceNote: 'Estimasi video & foto korporat lengkap',
        description: 'Paket aset visual untuk komunikasi korporat di berbagai kanal.',
        features: ['Produksi multi-hari', 'Video dan fotografi perusahaan', 'Versi kanal digital dan presentasi', 'Aset visual terkoordinasi'],
        action: 'Diskusikan proyek besar',
      },
    ],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Ruang kerja modern untuk profil perusahaan',
  },
]
