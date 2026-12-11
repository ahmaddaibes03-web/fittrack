# FitTrack – Fiziksel Aktivite Takip Uygulaması

Mobil Programlama laboratuvar föyü ve Devamı.pdf temel alınarak React Native, Expo ve JavaScript ile hazırlanmıştır. Firebase Authentication, Cloud Firestore, GPS, Pedometer, Accelerometer, Gyroscope, yerel bildirimler ve SVG grafikler kullanılır. Başlıklarda Marck Script, metinlerde Andika fontları kullanılır.

## Kurulum

Bu arşiv mobil ve web kaynaklarını, package.json dosyasını ve GitHub Pages dağıtım betiğini içerir. Proje klasöründe:

```powershell
npm install
npx expo install react-native-web react-dom
npx expo install --check
```

package-lock.json npm tarafından oluşturulur; GitHub'a ekleyiniz. Mevcut projenizi güncelliyorsanız Firebase yapılandırmanızı ve özel renklerinizi yedekleyiniz. Firebase ayarları artık config/firebaseConfig.js dosyasındadır.

## Firebase

1. Firebase Console'da FitTrack projesi oluşturun.
2. Web uygulaması ekleyin (FitTrack Mobile), firebaseConfig nesnesini config/firebaseConfig.js dosyasına yerleştirin.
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

## Web ve GitHub Pages

```powershell
npm run web
npm run build:web
npm run deploy
```

GitHub deposunun adı `fittrack` olmalıdır (farklı ad kullanılırsa app.json içindeki experiments.baseUrl güncellenir). GitHub Settings → Pages → Deploy from a branch → gh-pages → /(root) → Save. Firebase Authentication → Settings → Authorized domains alanına GitHub Pages alan adını ekleyiniz. Ana dalda tüm kaynak kodlar, package.json ve oluşturulan package-lock.json bulunmalıdır; gh-pages dalı yalnızca derlenmiş web çıktısını içerir. dist, node_modules ve .expo ana dala eklenmez.

Web için harita yerine rota noktası sayısı gösterilir. Yerel bildirimler web üzerinde kapalıdır. GPS ve hareket sensörleri tarayıcı/cihaz izinlerine bağlıdır; manuel kayıt kullanılabilir. Web paylaşımı desteklenmiyorsa özet kopyalanır. Web uyarıları ve onayları tarayıcı iletişim kutuları kullanır. Mobil uygulamanın özgün harita, bildirim ve kimlik doğrulama kodları korunmuştur. Web derlemesi, gerçek Firebase bağlantısı ve yayınlama işlemi bu arşiv hazırlanırken çalıştırılmamıştır; yerel test gereklidir.
