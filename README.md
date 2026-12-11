# 🖼️ Toplu Görsel Sıkıştırıcı & Dönüştürücü

Fotoğraflarınızı tarayıcıda toplu olarak sıkıştıran, WebP/JPEG/PNG'ye dönüştüren, boyutlandıran ve EXIF (konum/kamera) verilerini otomatik temizleyen gizlilik odaklı araç.

Canlı sürüm: https://buurakosee.github.io/image-toolkit/

## Özellikler
- Toplu sürükle-bırak işleme
- WebP, JPEG, PNG dönüştürme ve kalite ayarı
- Maksimum genişlik/yükseklik ile orantılı küçültme
- **Otomatik EXIF temizleme:** Canvas üzerinden yeniden kodlama sayesinde GPS/cihaz bilgileri silinir
- Tek tek indirme veya tümünü tek ZIP olarak indirme
- %100 tarayıcıda çalışır, sunucuya dosya gitmez

## Testler
```bash
node test/utils.test.js
```

## Geliştirici
Burak Köse · Plate Medya Prodüksiyon · [@buurakosee](https://github.com/buurakosee)

## Lisans
MIT
