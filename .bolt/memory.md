# Project memory

## Product intent & audience

- Web sitesi **Ayvalık Filarmoni Orkestrası** için; konser tanıtımı, kurumsal bilgi ve medya galerisi içeriyor.
- Hedef kitle: konser dinleyicileri, orkestra destekçileri ve yerel ziyaretçiler.
- Güncel odak: Sezon Açılışı — Yeni Yıl Konseri etkinliğinin öne çıkarılması.
- Supabase kullanılıyor (migration `supabase/migrations/` altında); bağlantı bilgileri ortam değişkenlerinden okunur, gerçek değerler kodda saklanmaz.

## Brand personality & voice

- Klasik orkestra kimliği: zarif, kültürlü, resmî ama sıcak.
- Türkçe içerik; etkinlik adları tam ve resmî yazılıyor (ör. "Ayvalık Filarmoni Orkestrası Sezon Açılışı Yeni Yıl Konseri").

## Visual design & UX direction

- Fotoğraf ağırlıklı sunum: orkestra sahne kareleri hero, kurumsal alan ve medya galerisinde kullanılıyor; dış (remote) görsel bağlantılar yerine `/public` altındaki yerel görseller tercih ediliyor.
- Etkinlik afişi hero bölgesinde vurgulu (highlight) bileşen olarak gösteriliyor.
- Logo header'da belirgin; kullanıcı logonun biraz daha büyük olmasını istiyor.
- Bölümler: hero, kurumsal/about alanı, medya galerisi, etkinlik afişi vurgusu.

## Decisions, constraints & rationale

- Framework: **Vite + React**; giriş noktası `index.html` → `/src/main.tsx` (doğrulandı).
- GitHub yüklemesinde düzleşen klasör yapısı import yollarına göre yeniden kuruldu: `src/`, `src/components/`, `src/hooks/`, `src/lib/`, stil dosyaları, `vite-env` tip tanımı, DB migration `supabase/migrations/` altında.
- **Blank page hatası giderildi:** Supabase istemcisi eksik URL ile başlatılıyordu; yapılandırma Vite'ın okuyacağı konuma alındı ve istemci kodu sadeleştirildi. Type-check ve production build doğrulandı.
- **Supabase dayanıklılık kuralı (yeni):** `src/lib/supabase.ts` içinde `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` boş veya geçersizse `createClient()` hiç çağrılmaz, istemci `null` döner; bileşenler DB olmadan boş/örnek veriyle hatasız açılır. Veri çeken bileşenler istemci `null` iken sorgu çalıştırmaz; iletişim formu sayfayı kilitlemeden hata durumu gösterir. Uzak bağlantı başarısızlığında yükleme durumunun takılmaması sağlandı.
- Görseller yerel `/public` yollarından servis ediliyor.

## Open questions & assumptions

- Kullanıcı ikinci bir fotoğraf seti göndermeyi planlıyor; gelecek görsellerin yerleşimi beklenebilir.
- Afişin tam görsel içeriği/kalitesi ve logonun ideal boyutu için kullanıcı geri bildirimi alınmadı.
- Site statik tanıtım sitesi gibi duruyor; bilet satışı veya Supabase dinamik veri kullanımının kapsamı doğrulanmadı.