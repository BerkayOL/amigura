# Amigurumirem

El yapimi amigurumi vitrin sitesi - https://www.amigurumirem.com.tr

## Ürün, fiyat ve metin değiştirme

- Fiyat, ürün adı ve açıklama: `js/locales/tr.js` ve `js/locales/en.js` (`products` bölümü)
- Ürün listesi, filtre grubu, zemin rengi: `js/products-data.js`
- Fotoğraflar: `assets/img/<url>-<no>.webp` (arka planı şeffaf, en çok 1000×1200),
  aynı fotoğrafın kart boyu `-m.webp` (480×600) ve küçük boyu `-s.webp` (150×150)
- Paylaşım görseli (isteğe bağlı): `assets/og/<url>.jpg` (1200×630). Üzerinde fiyat yazar;
  fiyat değişince yenilenmeli veya silinmelidir. Dosya yoksa genel görsel kullanılır.

Değişiklikten sonra `npm run build` çalıştırın. Bu komut `urun/*.html` sayfalarını, ana sayfadaki
ürün listesini, her sayfanın üst ve alt bölümünü ve `sitemap.xml` dosyasını yeniden yazar;
bu dosyaları elle düzenlemeyin. `firebase deploy` aynı işlemi kendiliğinden yapar.

## Deploy (Firebase Hosting)

```bash
firebase use amigurumirem-9223e
firebase deploy --only hosting
```

## Performans ölçümü

Yerel (geliştirme):

```bash
npm run lighthouse:ci
```

DNS aktif olduktan sonra canlı site:

```bash
npm run lighthouse:prod
```

Alternatif: [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https://www.amigurumirem.com.tr/)
