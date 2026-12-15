/* Google Form ayarları.
   Formu kurduktan sonra "Önceden doldurulmuş bağlantı al" ile alınan bağlantıdaki
   entry numaralarını buraya yazın. action boş kalırsa uygulamalar çalışır ama veri göndermez. */
window.FORM_CONFIG = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLScd9jAguF-SqGrHTa2K7tHVAOfp1mNu5bJ7gfwMyarwTgDehA/formResponse',            // örnek: 'https://docs.google.com/forms/d/e/XXXXXXXX/formResponse'
  entries: {
    task: 'entry.776010206',            // Görev
    prime_kus: 'entry.1102397223',       // Ördek-tavşan: kuş grubu
    prime_memeli: 'entry.85034748',    // Ördek-tavşan: memeli grubu
    drm_yem: 'entry.1278795435',         // DRM: "uyku"
    drm_gercek: 'entry.691660969',      // DRM: gerçek kelimeler (0-3)
    drm_ilgisiz: 'entry.1804912942',     // DRM: ilgisiz kelimeler (0-3)
    stroop: 'entry.10665668',          // Stroop etkisi aralığı
    ml: 'entry.2014764994'               // Müller-Lyer illüzyon büyüklüğü aralığı
  }
};
