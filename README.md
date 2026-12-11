# FitTrack – Fiziksel Aktivite Takip Uygulaması

Mobil Programlama laboratuvar föyü ve Devamı.pdf temel alınarak React Native, Expo ve JavaScript ile hazırlanmıştır. Firebase Authentication, Cloud Firestore, GPS, Pedometer, Accelerometer, Gyroscope, yerel bildirimler ve SVG grafikler kullanılır. Başlıklarda Marck Script, metinlerde Andika fontları kullanılır.

## Kurulum

Bu arşiv kaynak dosyalarını içerir. Expo SDK'ya uygun package.json, package-lock.json ve assets klasörü aşağıdaki kurulum sırasında oluşturulur.

```powershell
npx create-expo-app@latest fittrack --template blank
cd fittrack
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
npx expo install firebase @react-native-async-storage/async-storage
npx expo install expo-location expo-sensors expo-haptics expo-notifications
npx expo install react-native-maps react-native-svg
npx expo install expo-font @expo/vector-icons
npx expo install @expo-google-fonts/marck-script @expo-google-fonts/andika
```

Arşiv içeriğini proje köküne kopyalayın. package.json dosyasındaki `main` alanını `expo-router/entry` yapın. Arşivdeki app.json föydeki ayarları içerir; varsa mevcut ikon ve diğer geçerli ayarları koruyun. .gitignore dosyasını mevcut kurallarla birleştirin.

## Firebase

1. Firebase Console'da FitTrack projesi oluşturun.
2. Web uygulaması ekleyin (FitTrack Mobile), firebaseConfig nesnesini config/firebase.js dosyasına yerleştirin.
3. Authentication → Sign-in method → Email/Password sağlayıcısını etkinleştirin.
4. Firestore Database → Create database → Standard → uygun Avrupa bölgesi → Production mode seçin.
5. Firestore Database → Rules bölümüne firestore.rules dosyasının içeriğini yapıştırıp Publish yapın. Kurallar her kullanıcının yalnızca kendi profil, aktivite ve rozetlerine erişmesini sağlar. Koleksiyonlar uygulama tarafından oluşturulur.
6. Gerçek kullanıcı parolalarını, servis hesabı anahtarlarını, kişisel GPS verilerini paylaşmayın.

```powershell
npx expo-doctor
npx expo start --go --clear
```

Expo Go ile QR kodu okutun. Pedometer desteklenmezse manuel adım girişi kullanın. GPS yalnızca ön planda izlenir. Bildirimler yereldir, uzak push kullanılmaz.

## Özellikler

- Kayıt, giriş, çıkış, şifre sıfırlama, oturum kalıcılığı
- Günlük hedef, Dashboard, canlı GPS ve segmentli rota, manuel aktivite
- Aktivite geçmişi: filtreleme, düzenleme, silme; gerçek zamanlı Firestore verileri
- Günlük, haftalık ve son 30 günlük istatistikler
- Accelerometer ve Gyroscope grafikleri
- Altı rozet, günlük hatırlatma, hedef ve rozet bildirimleri
- Profil ve bildirim tercihleri

## Ek geliştirmeler (Adım 42)

- Görev 2 – Aktivite paylaşma: Geçmiş ekranındaki Paylaş butonu Share API ile özet paylaşır; GPS koordinatları paylaşılmaz.
- Görev 3 – Kişisel rekorlar: İstatistikler ekranından açılır. En uzun süre, en uzun mesafe, en yüksek günlük adım ve en uzun seri gösterilir. Yeni paket gerekmez.

## Doğrulama ve teslim

Kaynaklar sözdizimi ve yerel import/export bakımından kontrol edildi. Örnek aktivite hesapları ve rozet kuralları yerel JavaScript testinden geçti. Firebase, Expo Go, GPS, sensörler ve bildirimler gerçek cihazda henüz doğrulanmadı. TEST-KONTROL.md ve YAPAY-ZEKA-RAPORU.md dosyalarını kendi testlerinizden sonra tamamlayın. node_modules ve .expo klasörlerini GitHub'a yüklemeyin.
