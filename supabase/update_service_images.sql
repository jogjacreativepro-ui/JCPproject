-- Perbarui foto 6 layanan North Production dari Supabase Storage (studio-media)
update public.services
set
  image = v.image,
  image_alt = v.image_alt,
  updated_at = now()
from (
  values
    ('foto-produk', 'https://qzlxugnpgnmslskzahie.supabase.co/storage/v1/object/public/studio-media/services/foto-produk.jpg', 'Botol serum kaca amber di atas alas kayu dengan bayangan daun hangat'),
    ('foto-video-event', 'https://qzlxugnpgnmslskzahie.supabase.co/storage/v1/object/public/studio-media/services/foto-video-event.jpg', 'Penonton menyaksikan panggung acara dengan latar cahaya bokeh hangat di ruang gelap'),
    ('portrait-corporate', 'https://qzlxugnpgnmslskzahie.supabase.co/storage/v1/object/public/studio-media/services/portrait-corporate.jpg', 'Portrait eksekutif profesional dalam blazer abu-abu di samping dinding oranye terakota'),
    ('brand-lifestyle', 'https://qzlxugnpgnmslskzahie.supabase.co/storage/v1/object/public/studio-media/services/brand-lifestyle.jpg', 'Dua model dalam sesi editorial fesyen mantel hangat dan tas clutch bermotif untuk gaya hidup brand'),
    ('komersial-iklan', 'https://qzlxugnpgnmslskzahie.supabase.co/storage/v1/object/public/studio-media/services/komersial-iklan.jpg', 'Kru produksi dan operator kamera sinema di set studio bata dengan lampu sorot hangat'),
    ('company-profile-visual-digital', 'https://qzlxugnpgnmslskzahie.supabase.co/storage/v1/object/public/studio-media/services/company-profile-visual-digital.jpg', 'Tim mempresentasikan profil visual perusahaan di layar laptop di atas meja kayu')
) as v(slug, image, image_alt)
where public.services.slug = v.slug;
