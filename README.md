# WhatsApp Arayüz Klonu

WhatsApp'ın sohbet, durum, aramalar, kamera ve ayarlar ekranlarının React Native ile arayüz uygulaması.

![Uygulama ekranı](docs/ekran.png)

## Neler var

- Bottom Tabs ile WhatsApp sekme yapısı
- Özel header bileşenleri ve sekme ikonları
- Sohbet listesi kartları
- Redux Toolkit ile durum yönetimi

## Kurulum

Bu proje Firebase kullanır. Kendi Firebase projenden indirdiğin `google-services.json` dosyasını `android/app/` klasörüne koy (güvenlik nedeniyle repoya eklenmedi).

```bash
npm install
npx react-native start
npx react-native run-android
```
