# Project memory

## Product intent & audience

- Web sitesi **Ayvalık Filarmoni Orkestrası** için; konser tanıtımı, kurumsal bilgi ve medya galerisi içeriyor.
- Hedef kitle: konser dinleyicileri, orkestra destekçileri ve yerel ziyaretçiler.
- Güncel odak: Sezon Açılışı — Yeni Yıl Konseri etkinliğinin öne çıkarılması.

## Brand personality & voice

- Klasik orkestra kimliği: zarif, kültürlü, resmî ama sıcak.
- Türkçe içerik; etkinlik adları tam ve resmî yazılıyor (ör. "Ayvalık Filarmoni Orkestrası Sezon Açılışı Yeni Yıl Konseri").

## Visual design & UX direction

- Fotoğraf ağırlıklı sunum: orkestra sahne kareleri hero, kurumsal alan ve medya galerisinde kullanılıyor; dış (remote) görsel bağlantıları yerine `/public` altındaki yerel görseller tercih ediliyor.
- Etkinlik afişi hero bölgesinde vurgulu (highlight) bileşen olarak gösteriliyor.
- Logo header'da belirgin; kullanıcı logo ölçeğinin biraz daha büyük olmasını istiyor.
- Bölümler: hero, kurumsal/about alanı, medya galerisi, etkinlik afişi vurgusu.

## Decisions, constraints & rationale

- Framework: **Vite + React**.
- GitHub'a yüklerken klasör hiyerarşisi düzleşmişti; dosyalar import yollarına göre yeniden yerleştirildi: `src/`, `src/components/`, `src/hooks/`, `src/lib/`, genel stil dosyaları, `vite-env` tip tanımı `src` içinde, DB migration `supabase/migrations/` altında.
- Derleme (type-check + production build) hatasız doğrulandı; kök dizine bağlı kalan dosyalardan kaynaklanan Vite başlangıç hatası giderildi.
- Görseller yerel `/public` yollarından servis ediliyor.

## Open questions & assumptions

- Kullanıcı ikinci bir fotoğraf seti daha göndermeyi planlıyor ("ikinci attığımda"); gelecek görsellerin yerleşimi beklenebilir.
- Afişin tam görsel içeriği/kalitesi ve logonun ideal boyutu için kullanıcı geri bildirimi alınmadı.
- Site statik tanıtım sitesi gibi duruyor; bilet satışı veya dinamik veri ihtiyacı doğrulanmadı.