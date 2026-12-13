# Beynini Kandırabilir misin?

Kognitif Sinirbilim Kulübü etkinliği için telefon uygulaması: 4 veri toplayan görev ve 7 illüzyonluk bir galeri. Tamamen statik; GitHub Pages'te çalışır.

## Yayınlama (GitHub Pages)

1. GitHub'da `beynini-kandir` adında herkese açık bir depo açın.
2. Bu klasördeki her şeyi deponun köküne yükleyin (`index.html` kökte olmalı).
3. Depoda Settings → Pages → "Deploy from a branch" → `main` / `(root)` → Save.
4. Bir iki dakika sonra uygulama şu adreste açılır: https://munirella.github.io/beynini-kandir/

Sunumdaki QR kodu ve `img/qr.png` bu adres için üretildi. Depo adını değiştirirseniz QR kodunun yeniden üretilmesi gerekir.

## Google Form kurulumu

Uygulama, sonuçları otomatik olarak bir Google Form'a gönderir. `config.js` boş kaldığı sürece uygulama çalışır ama veri göndermez.

1. Yeni bir Google Form açın. Ayarlar: e-posta toplama kapalı, oturum açma zorunlu değil, "1 yanıtla sınırla" kapalı.
2. Aşağıdaki 8 soruyu **çoktan seçmeli** olarak, **zorunlu olmadan** ekleyin. Seçenek metinleri tam olarak bu şekilde olmalı (büyük-küçük harf ve tire dahil); uymayan yanıtları Google kaydetmez.

| # | Soru başlığı (serbest) | Seçenekler |
|---|---|---|
| 1 | Görev | `priming`, `drm`, `stroop`, `ml` |
| 2 | Ördek-tavşan: kuş grubu | `Ördek`, `Tavşan`, `Başka bir şey` |
| 3 | Ördek-tavşan: memeli grubu | `Ördek`, `Tavşan`, `Başka bir şey` |
| 4 | Kelime listesi: "uyku" | `Gördüm`, `Görmedim` |
| 5 | Kelime listesi: gerçek kelimeler | `0`, `1`, `2`, `3` |
| 6 | Kelime listesi: ilgisiz kelimeler | `0`, `1`, `2`, `3` |
| 7 | Stroop etkisi | `< 0 ms`, `0-99 ms`, `100-199 ms`, `200-299 ms`, `300-399 ms`, `400+ ms` |
| 8 | Çizgiler: illüzyon büyüklüğü | `negatif`, `%0-4`, `%5-9`, `%10-14`, `%15-19`, `%20-29`, `%30+` |

3. Formun sağ üstündeki ⋮ menüsünden "Önceden doldurulmuş bağlantı al"ı seçin, her soruda herhangi bir seçeneği işaretleyin ve "Bağlantı al"a basın.
4. Bağlantıdaki `entry.XXXXXXX` numaralarını `config.js` içine yazın; `action` için bağlantıdaki `viewform` kısmını `formResponse` yapın. (Ya da bağlantıyı Claude'a gönderin, doldursun.)
5. Kapanışta Form'un Yanıtlar → Özet sekmesi her soru için hazır grafik gösterir.

Her görevin sonucu bir telefondan yalnızca bir kez gönderilir.

## İçerik

- `priming.html` Görev 1: ördek-tavşan (rastgele iki grup: kuş / memeli)
- `bellek.html` Görev 2: DRM sahte bellek ("uyku" listesi)
- `stroop.html` Görev 3: Stroop (PSYC3204 Stroop uygulamasından uyarlandı)
- `cizgiler.html` Görev 4: Müller-Lyer ayarlama
- Galeri: `ardil-imge.html`, `troxler.html`, `kor-nokta.html`, `golge.html`, `mooney.html`, `degisim.html`, `lila.html` (uyarı ekranlı)
- `audio/shepard-tonu.mp3` Shepard tonu (24 sn, salon hoparlöründen çalmak için)

Görseller: Mooney ve değişim körlüğü fotoğrafları scikit-image örnek görsellerinden (kedi ve kahve fincanı CC0; roket fotoğrafı SpaceX, kamu malı). Ördek-tavşan çizimi ve gölge sahnesi bu uygulama için yeniden çizildi.
