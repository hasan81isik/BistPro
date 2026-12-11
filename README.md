# BISTPRO — Borsa İstanbul Portföy ve İzleme Listesi Uygulaması

**BISTPRO**, Borsa İstanbul (BIST) hisselerini takip etmek, favori izleme listeleri oluşturmak ve lot bazlı kişisel portföy maliyetlerini tarayıcı üzerinde yerel olarak yönetmek amacıyla geliştirilmiş modern, karanlık temalı bir web uygulamasıdır.

🔗 **Canlı Demo (Vercel):** [https://bist-pro-psi.vercel.app/](https://bist-pro-psi.vercel.app/)  
📂 **GitHub Deposu:** [https://github.com/hasan81isik/BistPro](https://github.com/hasan81isik/BistPro)

---

## 📸 Proje Ekran Görüntüsü

![BISTPRO Uygulama Ekran Görüntüsü](./screenshot.png)

---

## ✨ Öne Çıkan Özellikler

* **Portföy Özeti ve Kâr/Zarar Takibi:** Güncel portföy değeri, toplam alış maliyeti, anlık kâr/zarar tutarı ve yüzdesel getiri hesaplamaları.
* **İzleme Listesi (Favoriler):** Sık takip edilen hisseleri yıldızlayarak üst panelde özel bir izleme listesinde görüntüleme.
* **Sektör ve Endeks Kategorileri:** BIST 30, BIST 100 ve sektörel bazda (Banka & Finans, Savunma & Havacılık, Sanayi, Holding, Enerji vb.) filtrelenebilir hisse listesi.
* **Lot Bazlı Kayıt ve Kişisel Notlar:** Her hisse için lot adedi, alış maliyeti, stop/hedef seviyeleri ve kişisel strateji notları ekleme.
* **Kalıcı Veri Depolama (`LocalStorage`):** Girilen tüm portföy ve favori verilerinin herhangi bir harici veritabanına ihtiyaç duymadan kullanıcının tarayıcısında güvenle saklanması ve JSON olarak yedeklenebilmesi.
* **Yasal Bilgilendirme ve Veri Uyarısı:** Arayüzde görünür şekilde yer alan *"Veriler 15 dk gecikmelidir"* ve *"Yatırım tavsiyesi değildir"* bilgilendirme etiketleri.

---

## 🛠️ Kullanılan Teknolojiler

* **Frontend Çatısı:** React 18 (Vite 5 ile)
* **Stil ve Arayüz:** Tailwind CSS 3, PostCSS, Autoprefixer
* **İkon Kütüphanesi:** Lucide React
* **Veri Yönetimi:** Tarayıcı `LocalStorage` API & CORS Proxy üzerinden piyasa veri akışı
* **Sürüm Kontrolü ve Yayınlama:** Git, GitHub ve Vercel

---

## 🤖 Yapay Zeka Kullanım Süreci

Bu proje, **Yapay Zeka Destekli Web Geliştirme** süreci kapsamında **Google Gemini** ve yapay zeka destekli geliştirme ortamı kullanılarak adım adım inşa edilmiştir:

1. **Planlama ve Veri Modeli Tasarımı:** Uygulamanın temel ekran kurgusu (üst özet kartları, favori şeridi ve kategorize edilmiş hisse ızgarası) ile `LocalStorage` üzerinde tutulacak portföy/lot veri yapısı yapay zeka ile birlikte planlandı.
2. **Bileşen Üretimi ve Arayüz Tasarımı:** Tailwind CSS kullanılarak yüksek kontrastlı karanlık tema (dark mode) renk paleti, duyarlı (responsive) kart yapıları ve mini fiyat grafiği (SVG) bileşenlerinin kodlamasında yapay zekadan destek alındı.
3. **Veri Akışı ve Hata Ayıklama (Debugging):** Canlı fiyat çekme mekanizmasındaki CORS kısıtlamalarının aşılması, yedek veri akışı (fallback) senaryolarının kurgulanması ve derleme (`npm run build`) sırasında karşılaşılan hataların tespit edilip çözülmesinde yapay zeka kullanıldı.
4. **Güvenlik ve Dağıtım (Deployment):** `.gitignore` yapılandırması, yasal uyarı etiketlerinin arayüze entegrasyonu, GitHub sürüm kontrolü adımları ve Vercel üzerinde canlı yayına alma süreçleri yapay zeka rehberliğinde tamamlandı.
5. **Dokümantasyon:** Projenin kurulum, mimari ve kullanım adımlarını özetleyen bu `README.md` dokümanı yapay zeka desteğiyle hazırlandı.

---

## 🚀 Kurulum ve Yerelde Çalıştırma

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz:

1. **Depoyu klonlayın:**
   ```bash
   git clone [https://github.com/hasan81isik/BistPro.git](https://github.com/hasan81isik/BistPro.git)
   cd BistPro
