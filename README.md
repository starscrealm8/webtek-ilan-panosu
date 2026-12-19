# Staj ve İş İlanı Panosu

- **Geliştirici:** Mehmet Kadir Birlik
- **Canlı Site:** https://starscrealm8.github.io/webtek-ilan-panosu/
- **GitHub Deposu:** https://github.com/starscrealm8/webtek-ilan-panosu

## Adımlar Özeti

- **Adım 0:** `webtek-ilan-panosu` GitHub deposu oluşturuldu, ilk `index.html` dosyası eklendi ve GitHub Pages yayına alındı.
- **Adım 1:** `header`, `nav`, `main`, `section` ve `footer` öğeleriyle anlamsal HTML5 sayfa iskeleti kuruldu.
- **Adım 2:** HTML5 doğrulama öznitelikleri (`required`, `type`, `pattern`, `title`) içeren `#basvuru` formu ve gönderimi sayfa yenilemeden yöneten `form.js` eklendi.
- **Adım 3:** `stil.css` dosyasında `:root` üzerinde kişisel `--ton: 9;` değeri tanımlandı ve `--ana` başta olmak üzere tema renkleri bu tondan üretildi.
- **Adım 4:** `#ilanlar` listesi, CSS Grid ile mobilde (375 px) tek sütun ve geniş ekranda (1200 px) çok sütunlu olacak şekilde duyarlı hâle getirildi.
- **Adım 5:** `ilanlar.json` dosyasına 9 ve 10 numaralı iki hayali ilan eklendi; `fetch` ile veri çekme, hata kontrolü ve dört arayüz durumu (`yukleniyor`, `bos`, `hata`, `veri`) tamamlandı.
- **Adım 6:** `#alan` seçim kutusu ve büyük/küçük harf duyarsız `#arama` kutusu eklenerek iki süzgecin birlikte çalışması sağlandı.
- **Adım 7:** Kartlara `.basvur` düğmesi eklendi; seçimler `localStorage`'da `basvuracaklarim` anahtarıyla sayı dizisi olarak saklandı, sayaç (`#liste-sayisi`) ve olay delegasyonu eklendi.
- **Adım 8:** Veri getirme işlevi `veri.js` ES modülüne taşındı, `app.js` içinde `import` edildi ve `index.html`'de `type="module"` kullanıldı.

## Yapay Zekâ Kullanımı

Proje dosyalarının hazırlanmasında, duyarlı CSS Grid yerleşiminin kurulmasında ve `localStorage` ile ES modül yapısının oluşturulmasında yapay zekâdan yararlanıldı.
