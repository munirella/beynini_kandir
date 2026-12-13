/* Google Form ayarları.
   Formu kurduktan sonra "Önceden doldurulmuş bağlantı al" ile alınan bağlantıdaki
   entry numaralarını buraya yazın. action boş kalırsa uygulamalar çalışır ama veri göndermez. */
window.FORM_CONFIG = {
  action: '',            // örnek: 'https://docs.google.com/forms/d/e/XXXXXXXX/formResponse'
  entries: {
    task: '',            // Görev
    prime_kus: '',       // Ördek-tavşan: kuş grubu
    prime_memeli: '',    // Ördek-tavşan: memeli grubu
    drm_yem: '',         // DRM: "uyku"
    drm_gercek: '',      // DRM: gerçek kelimeler (0-3)
    drm_ilgisiz: '',     // DRM: ilgisiz kelimeler (0-3)
    stroop: '',          // Stroop etkisi aralığı
    ml: ''               // Müller-Lyer illüzyon büyüklüğü aralığı
  }
};
