# Yapay zekâ kullanım raporu – FitTrack

Bu rapor bir taslaktır. Öğrenci kendi yaptığı değişiklikleri ve gerçek cihaz test sonuçlarını tamamlamalıdır.

## Görev 2 – Aktivite paylaşma
- Araç: ChatGPT
- İstek: FitTrack laboratuvarını iki föye bağlı kalarak tamamen gerçekleştir; Adım 42'deki aktivite paylaşımını Share API ile ekle. GPS koordinatlarını paylaşma.
- Eklenen kütüphane: Yok (React Native Share API).
- Değiştirilen dosya: app/(main)/gecmis.js.
- Fonksiyon: paylas(item), aktivitenin türünü, tarihini, adımını, süresini, mesafesini ve tahmini kaloriyi metin olarak paylaşır.
- Karşılaşılan sorun / çözüm: GPS koordinatlarının gizliliği; paylaşım metninde route alanı kullanılmadı.
- Öğrencinin yaptığı değişiklikler: [Öğrenci dolduracak]
- Gerçek cihaz testi: [Öğrenci dolduracak: Paylaş butonuna bas, metni ve GPS koordinatlarının bulunmadığını kontrol et.]
- Öğrenilen kavramlar: Share API, async/await, mevcut veri modelini kullanma.

## Görev 3 – Kişisel rekorlar
- Araç: ChatGPT
- İstek: FitTrack laboratuvarına mevcut yapıyı koruyarak en uzun süre, en uzun mesafe, en yüksek günlük adım ve en uzun aktivite serisini gösteren bir ekran ekle.
- Eklenen kütüphane: Yok.
- Değiştirilen dosyalar: app/(main)/_layout.js, app/(main)/istatistik.js, constants/badges.js; yeni app/(main)/rekorlar.js.
- Fonksiyonlar: useActivities ile gerçek zamanlı veriler alınır; Math.max ile maksimumlar, günlük toplamlar ve mevcut enUzunSeri fonksiyonu ile rekorlar bulunur.
- Karşılaşılan sorun / çözüm: Aynı güne ait birden çok aktivitenin adımları birlikte toplanır; mevcut seri fonksiyonu yeniden yazılmaz, export edilir.
- Öğrencinin yaptığı değişiklikler: [Öğrenci dolduracak]
- Gerçek cihaz testi: [Öğrenci dolduracak: örnek üç aktiviteyle 40 dakika, 8 km, 5.500 adım ve 1 günlük seri değerlerini kontrol et.]
- Öğrenilen kavramlar: map, Math.max, nesne ile gruplama, Expo Router, onSnapshot.

## Genel doğrulama
26 JavaScript dosyası sözdizimi ve yerel import/export kontrolünden geçti. Örnek toplamlar, Haversine, süre, kalori ve rozet hesapları yerel testte doğrulandı. Gerçek cihaz ve Firebase testleri henüz gerçekleştirilmedi.
