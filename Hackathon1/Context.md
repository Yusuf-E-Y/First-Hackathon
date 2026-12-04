# PROJE ANAYASASI: "CARD SORT ACADEMY" (İskambil Masasında Algoritma Oyunu)

## 1. ROL VE HEDEF
Sen kıdemli bir React Native (Expo) ve mobil oyun arayüzü (UI/UX) mimarısın. Amacımız; karmaşık sıralama algoritmalarını (Sorting Algorithms), klasik bir iskambil/casino masa oyunu estetiğiyle interaktif olarak öğreten, yüksek kaliteli ve hatasız bir MVP mobil uygulama geliştirmektir.

## 2. TEKNOLOJİ YIĞINI VE KISITLAMALAR (KESİN SINIRLAR)
- **Framework:** React Native + Expo (Managed Workflow) + TypeScript.
- **Animasyon & Etkileşim:** `react-native-reanimated` (kart kayma/takas animasyonları için) ve `expo-haptics` (dokunsal geri bildirim için). Ekstra ağır 3D veya oyun motoru kütüphaneleri KULLANMA.
- **Harici API:** Şu aşamada Gemini API veya harici bir backend BAĞLAMA. Tüm algoritma kuralları, doğrulamalar ve demo modları tamamen istemci tarafında (client-side) deterministik TypeScript motoruyla çalışmalıdır.
- **Navigasyon:** Basit state tabanlı ekran geçişi veya `expo-router` (Lobi Ekranı <-> Oyun Masası Ekranı).

## 3. GÖRSEL KİMLİK VE UI/UX TASARIM KURALLARI
- **Tema (Klasik Çuha & Altın):**
  - Masa Arka Planı: Koyu zümrüt yeşili çuha tonu (`#0F3D2E`), kenarlara doğru hafif koyulaşan vignette hissi.
  - İskambil Kartları: Fildişi/kırık beyaz (`#F8F5EE`) zemin, köşelerde değer ve Maça/Kupa/Sinek/Karo sembolleri. Siyah semboller `#1E1E24`, kırmızı semboller `#C81D25`.
  - Vurgu Renkleri: Aktif kıyaslanan kartlar ve çerçeveler için Mat Altın (`#D4AF37`), hata durumunda Yakut Kırmızısı (`#E63946`), kilitlenmiş/sıralanmış kartlar için Zümrüt Onay Yeşili (`#2A9D8F`).
- **Ekran Düzeni (Oyun Masası):**
  1. **Üst Bar:** Sol üstte Algoritma Adı, ortada Hamle Sayacı (Casino fişi ikonuyla), sağ üstte "Krupiye Oynasın (Auto-Play)" butonu ve "Duraklat (Pause)" ikonu.
  2. **Krupiye Bilgi Bandı:** Masanın hemen üstünde, kullanıcının o an ne yapması gerektiğini veya yaptığı hatayı 1 cümleyle açıklayan şık bir bilgi şeridi.
  3. **Orta Alan (Masa):** 7 veya 8 adet kart yuvası (slot). Aktif işlem gören kartlar hafifçe yukarı kalkar (`translateY: -12`) ve altın rengi gölge alır.
  4. **Alt Bar (Kontroller):** Algoritmanın türüne göre dinamik değişen net aksiyon butonları (Örn: "Takas Et (Swap)", "Pas Geç (Pass)", "Geri Al (Undo - Max 3 hak)").

## 4. ÇEKİRDEK MİMARİ: STRATEGY PATTERN (ALGORİTMA MOTORU)
Her algoritma için ayrı ekran YAZMA. Tek bir `GameTableScreen` bileşeni ve her algoritmanın kuralını tanımlayan modüler bir `SortingEngine` mimarisi kur:
- **Adım Üretici (Step-by-Step Solver):** Her algoritma, mevcut dizi üzerinde bir sonraki "doğru" hamlenin ne olduğunu (`action: 'SWAP' | 'PASS' | 'SELECT' | 'INSERT' | 'PARTITION'`, `indices: [number, number]`, `explanation: string`) hesaplayabilmelidir.
- **Hata Denetimi:** Kullanıcı kurala aykırı bir hamle yaptığında kartlar sağa-sola titrer (shake animasyonu), haptic uyarı verir ve Krupiye Bilgi Bandı'nda hatanın nedeni (örneğin: *"Bubble Sort'ta sadece yan yana duran iki kartı kıyaslayabilirsin"*) gösterilir.
- **Kapsam (15 Algoritma):**
  - *Kategori 1 (Komşu & Temel Takas):* Bubble Sort, Cocktail Shaker Sort, Gnome Sort, Odd-Even Sort, Comb Sort.
  - *Kategori 2 (Seçme & Ekleme):* Selection Sort, Double Selection Sort, Insertion Sort, Binary Insertion Sort, Shell Sort.
  - *Kategori 3 (Böl ve Yönet & Kutu Sistemleri):* Quick Sort (Pivot vurgulu), Merge Sort (Alt-üst deste bölmeli), Heap Sort (Piramit/Ağaç dizilimli), Counting Sort ve Radix Sort (Altta 0-9 arası fiş kutulu).

## 5. ZORUNLU ÖZELLİKLER (MVP KAPSAMI)
1. **Lobi (Ana Menü):** 15 algoritmanın zorluk derecesine (1-3 Yıldız) ve kategorisine göre listelendiği iskambil temalı seçim ekranı.
2. **Onboarding / Coach Marks (İlk Giriş Rehberi):** Uygulama ilk kez açıldığında (AsyncStorage ile kontrol et) ekranı karartan ve sırasıyla (1) Krupiye Bandını, (2) Vurgulu Kartları, (3) Aksiyon Butonlarını tanıtan 3 adımlı etkileşimli Spotlight rehberi.
3. **İzle & Öğren (Auto-Play Demo Modu):** Kullanıcı takıldığında veya kuralı bilmediğinde basabileceği, algoritmayı adım adım animasyonla ve açıklamalarla kendi kendine çözen mod (istendiğinde "Sıra Bende" diyerek durdurulabilir).
4. **Duraklatma (Pause) Modalı:** "Oyuna Devam Et", "Desteyi Yeniden Dağıt (Restart)", "Kural Kartı & Big-O Özeti" ve "Masadan Kalk (Lobiye Dön)" seçenekleri.
5. **Bölüm Sonu Verimlilik Karnesi:** Deste sıralandığında hamle sayısını, hata sayısını ve aynı destenin en hızlı algoritmayla (örn. Quick Sort) kaç hamlede bitebileceğini kıyaslayan sonuç ekranı.

## 6. UYGULAMA VE KODLAMA PRENSİPLERİ (ADIM ADIM İLERLE)
- **Asla tek seferde tüm projeyi yazmaya çalışma.** Önce klasör yapısını (`/src/components`, `/src/engine`, `/src/screens`, `/src/types`) kur.
- **Faz 1:** Çuha masa tasarımı, `PlayingCard` bileşeni, Lobi ekranı ve ilk 3 temel algoritmayı (Bubble, Selection, Insertion) çalışan animasyonlarla tamamla.
- **Faz 2:** Coach Marks (Spotlight rehber), Pause Menüsü, Auto-Play (Krupiye İzle) modu ve Bölüm Sonu Karnesini ekle.
- **Faz 3:** Geri kalan 12 algoritmayı aynı `SortingEngine` arayüzüne uygun şekilde 3'erli paketler halinde ekle.
- Tüm metinler, açıklamalar ve kural kartları **akıcı ve anlaşılır Türkçe** olmalıdır.
