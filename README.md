# ♠ CARD SORT ACADEMY ♥
### İskambil Masasında 10 Klasik Sıralama Algoritması (Mobil Uygulama)

**Card Sort Academy**, bilgisayar bilimlerinin en temel 10 sıralama algoritmasını klasik bir casino ve çuha masa oyunu atmosferinde interaktif, dokunsal ve eğitici olarak öğreten bir **React Native (Expo)** mobil uygulamasıdır.

---


<div align="center">
  <img src="../Assets/image.jpg" alt="Card Sort Academy — sıralama algoritmaları oyun ekranı" style="border-radius: 16px; border: 1px solid rgba(212, 175, 55, 0.35); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12); max-width: 100%; width: 720px; display: block; margin: 0 auto;" />
</div>

## 📱 Nasıl Çalıştırılır?

Projeniz hem fiziksel mobil cihazlarda (iOS & Android) hem de web tarayıcısında çalışmaya hazır durumdadır:

### 1. Web Tarayıcısında Açmak İçin (Anında Önizleme)
Masaüstü veya dizüstü tarayıcınızda açtığınızda otomatik olarak lüks bir akıllı telefon çerçevesinde (mobil simülatör) açılır:
```bash
npm run web
```
Tarayıcınızda `http://localhost:8081` adresine giderek oyunu hemen oynayabilirsiniz. (Sağ alttaki düğmeyle mobil görünüm ile tam ekran arasında geçiş yapabilirsiniz).

### 2. Fiziksel Telefonda Açmak İçin (Expo Go)
1. Telefonunuza **Expo Go** uygulamasını yükleyin (App Store veya Google Play Store'dan ücretsiz).
2. Terminalinizde şu komutu çalıştırın:
```bash
npx expo start
```
3. Terminalde beliren **QR kodu** telefonunuzun kamerasıyla (iOS) veya Expo Go içinden (Android) okutun. Uygulama saniyeler içinde telefonunuzda canlı açılacaktır!

---

## 🃏 10 Seçkin Sıralama Algoritması & Oyun Masaları

| No | Algoritma | Kategori | Zorluk | Karmaşıklık (Ort.) | İskambil Masası Mantığı |
|---|---|---|---|---|---|
| **1** | **Bubble Sort** | Komşu Takas | ★☆☆ | $O(n^2)$ | Ağır kartlar dipte kalır, hafif baloncuklar sağa doğru ardışık komşu takaslarıyla yükselir. |
| **2** | **Selection Sort** | Seçme & Ekleme | ★☆☆ | $O(n^2)$ | Masadaki açılmamış kartlar arasından en küçüğünü seçer, sıradaki boş yuvaya takas eder. |
| **3** | **Insertion Sort** | Seçme & Ekleme | ★☆☆ | $O(n^2)$ | Krupiyenin eline yeni gelen kartı, soldaki sıralı destede kendinden büyüklerle sola kaydırarak yerine oturtması. |
| **4** | **Cocktail Shaker** | Komşu Takas | ★★☆ | $O(n^2)$ | Çift yönlü baloncuk: Bir tur sağa gidip en büyüğü, bir tur sola dönüp en küçüğü kilitler. |
| **5** | **Gnome Sort** | Komşu Takas | ★☆☆ | $O(n^2)$ | Bahçıvan Cüce gibi: Kart doğruysa 1 adım ileri, solundakinden küçükse takas edip 1 adım geri çekilir. |
| **6** | **Comb Sort** | Komşu Takas | ★★☆ | $O(n^2)$ | Yan yana değil, küçülen bir aralıkla (gap/1.3) kartları kıyaslayarak kaplumbağa kartları hızla başa taşır. |
| **7** | **Shell Sort** | Seçme & Ekleme | ★★☆ | $O(n^{1.5})$ | Önce 5, sonra 3, sonra 1 aralıklı atlamalarla Insertion Sort yapar; desteyi roket hızında sıralar. |
| **8** | **Quick Sort** | Böl ve Yönet | ★★★ | $O(n \log n)$ | Sağdaki kartı **Pivot (Kral)** seçer. Pivottan küçükleri sola, büyükleri sağa ayırıp araya kilitler. |
| **9** | **Merge Sort** | Böl ve Yönet | ★★★ | $O(n \log n)$ | Desteyi küçük parçalara böler; birleştirirken iki alt destenin tepesinden daima en küçüğünü sıradaki yuvaya çeker. |
| **10** | **Heap Sort** | Böl ve Yönet | ★★★ | $O(n \log n)$ | Kartları ikili bir **Maksimum Piramidi** şeklinde dizer. En tepedeki lideri masanın sonuna kilitler. |

---

## 💎 Öne Çıkan Özellikler ve Tasarım

1. **Klasik Çuha & Altın Teması:**
   - Zümrüt yeşili çuha masa zemini (`#0F3D2E`), altın varaklı çerçeveler (`#D4AF37`), fildişi zeminli otantik iskambil kartları (`#FAF7EE`).
   - Kırmızı kartlar için yakut tonu (`#C81D25`), siyah kartlar için lüks kömür rengi (`#1E1E24`).

2. **Krupiye Bilgi Bandı & Canlı Rehber:**
   - Masanın üstünde Krupiye (`🤵`) o anki hamlenin nedenini, kuralını ve yapılan hatayı 1 cümleyle açıklar.
   - Takıldığınızda **"💡 İpucu"** butonuna basarak yapılması gereken hamleyi anında görebilirsiniz.

3. **İzle & Öğren (Auto-Play Krupiye Modu):**
   - Krupiyenin algoritmayı adım adım çözmesini izleyebilirsiniz.
   - **Hız kontrolü (1x / 2x / 3x)** ile animasyonları hızlandırabilir, istediğiniz anda **"Sıra Bende"** diyerek masayı devralabilirsiniz.

4. **Web Audio & Dokunsal (Haptic) Geri Bildirim:**
   - Kart dokunuşlarında çıtır kart sesi, takas hamlelerinde casino fişi şıngırtısı, hatalarda tok titreşim, deste tamamlandığında zafer fanfarı.

5. **Coach Marks (Spotlight Eğitim):**
   - Uygulamayı ilk kez açan oyuncuyu Krupiye Bandı, Kartlar ve Aksiyon butonlarıyla tanıştıran 3 adımlı zarif rehber.

6. **Bölüm Sonu Verimlilik Karnesi:**
   - Yapılan hamle sayısı, hata sayısı, algoritmanın teorik minimum hamlesi ve aynı desteyi **Quick Sort**'un kaç hamlede bitireceğini gösteren kıyaslama raporu.

7. **Big-O Karşılaştırma Rehberi:**
   - Lobide tek tıkla 10 algoritmanın En İyi, Ortalama, En Kötü ve Bellek karmaşıklıklarını yan yana listeleyen bilgi modalı.
