/* =====================================================================
   SİTE İÇERİĞİ — BU DOSYA SİTENİN TEK İÇERİK KAYNAĞIDIR
   =====================================================================
   Concept Mimarlık İnşaat (Serdivan / Sakarya) için hazırlanmıştır.

   KAYNAKLAR (13 Eki 2026, güncelleme 19 Eki 2026)
   - Proje adları, yerler, yıllar ve teknik bilgiler: firmanın kendi
     Instagram paylaşımları (@conceptmimarlik_, 494 gönderi) ve 19 Eki'de
     WhatsApp'tan proje proje gönderdiği adlar.
   - Fotoğraf ve videolar: aynı hesap + firmanın WhatsApp'tan gönderdiği
     dosyalar (13 Eki: 6 fotoğraf + 5 video; 19 Eki: 674 fotoğraf ve
     "Concept Mimarlık Foto" numarasından 48 video). Hangi görselin hangi
     projeye ait olduğu ve teyit listesi: notlar/ARASTIRMA.md.
   - "durum" alanı: tamamlanan / devam / boş (tasarım). Sekmeler buna göre.
   - Adres ve telefon: Instagram profili, Yandex Haritalar, Facebook sayfası.
   Paylaşımlarda yazmayan hiçbir ölçü, tarih ya da ad eklenmedi. Yayına
   almadan önce firma ile birlikte gözden geçirilmelidir (bkz. ARASTIRMA.md).

   NASIL KULLANILIR
   1) Metinler: tırnak içindeki yazıları değiştirin. Tırnakları (" ")
      ve satır sonlarındaki virgülleri silmeyin.
   2) Fotoğraflar: fotoğrafı "images" klasörüne koyun ve g("dosya-adi")
      yazın (uzantısız; dosya .jpg olmalı). Önerilen: geniş kenar
      1600–2400 px.
   3) Proje eklemek: "projects" listesindeki bir bloğu { ... }, kopyalayıp
      yapıştırın. "slug" adresi belirler (/projeler/slug/): küçük harf,
      boşluksuz, Türkçe karaktersiz ve her projede farklı olmalı. Yayımlanmış
      bir projenin slug'ı değişirse eskisini aşağıdaki "eskiAdresler"e ekleyin.
   4) Galeri düzeni: düz g("...") yazarsanız 1 geniş + 2 yan yana sırası
      uygulanır. Elle seçmek için:
          genis("ad")   tam genişlik (yatay fotoğraf)
          yatay("ad")   yarım genişlik, yatay
          dikey("ad")   yarım genişlik, dikey
          { video: "/images/ad.mp4", poster: g("ad") }   video
   5) Altı çizili kelime: manifesto cümlesinde [köşeli parantez] içine
      aldığınız kelimelerin altı çizilir.
   6) Bir bölümü kaldırmak: listesini boş bırakın (ör. news: [],).
   7) HER DEĞİŞİKLİKTEN SONRA (25 Eki 2026'dan beri): sayfalar arama
      motorları için hazır HTML olarak üretilir. concept-mimarlik klasöründe
          python araclar/gorsel.py     (yeni fotoğraf eklendiyse)
          node araclar/uret.js         (her zaman)
      çalıştırın. Ayrıntı: notlar/SEO-PLANI.md.
   ===================================================================== */

(function () {
  // images klasöründeki bir .jpg dosyasının yolunu üretir.
  function g(ad) { return "/images/" + ad + ".jpg"; }
  function dikey(ad) { return { src: g(ad), wide: false }; }
  function yatay(ad) { return { src: g(ad), land: true }; }
  function genis(ad) { return { src: g(ad), wide: true }; }

  window.SITE = {

    /* ---------- MARKA ---------- */
    brand: {
      name: "CONCEPT",              // logonun kalın kısmı
      suffix: "Mimarlık",          // logonun ince kısmı (kaydırınca gizlenir)
      // Logodaki "CA" işareti (firmanın logo PDF'sinden, 22 Eki 2026). Boş bırakılırsa yalnızca yazı görünür.
      mark: "M73.45 0.57C34.24 1.12 1.94 32.89 0.76 72.08C0 97.51 12.12 120.14 31.07 133.96L38.92 117.26C25.94 106.48 17.92 89.94 18.82 71.55C20.26 41.88 45.37 18.29 75.08 18.59C100.8 18.85 122.36 36.53 128.5 60.4L113.93 60.4C107.86 43.24 90.91 31.21 71.36 32.64C50.82 34.14 34.22 50.81 32.79 71.36C31.1 95.8 50.42 116.16 74.5 116.16C78.56 116.16 82.48 115.55 86.19 114.47L91.8 127.35C86.35 129.12 80.54 130.1 74.5 130.1C66.53 130.1 58.95 128.41 52.09 125.39L44.89 141.91C53.95 145.89 63.97 148.12 74.5 148.12C85.04 148.12 95.05 145.89 104.12 141.91L74.5 73.98L59.85 107.59C55.17 105.52 51.01 102.48 47.61 98.74L70.94 49.07L78.07 49.07L103.87 104.02C108.31 99.63 111.81 94.29 113.93 88.28L128.5 88.28C125.53 99.8 118.97 109.88 110.09 117.26L117.93 133.96C136.32 120.55 148.28 98.85 148.28 74.34C148.28 33.25 114.68 0 73.45 0.57",
      description: "Concept Mimarlık İnşaat; Sakarya Serdivan merkezli, mimari projeyi, inşaatı ve iç mekân uygulamasını tek elden yürüten bir mimarlık ve inşaat firmasıdır."
    },

    /* ---------- ÜST MENÜ ---------- */
    nav: [
      { label: "Projeler",   href: "/projeler/" },
      { label: "Tamamlanan", href: "/projeler/tamamlanan/" },
      { label: "Devam Eden", href: "/projeler/devam-eden/" },
      { label: "Hakkımızda", href: "/hakkimizda/" },
      { label: "İletişim",   href: "/hakkimizda/#iletisim" }
    ],

    /* ---------- ARAMA MOTORLARI (SEO) ----------
       Ana sayfanın Google'da görünen başlığı ve açıklaması. Diğer sayfalarınki proje adı, tür ve yerden kendiliğinden
       üretilir (js/main.js -> projectTitle, info). h1: ana sayfanın ekranda görünmeyen ana başlığı.
    */
    seo: {
      // 7 Ara 2026 (yol haritası madde 12, marka ayrımı): başlıklarda hep "Concept Mimarlık Sakarya" geçsin; Google
      // "concept mimarlık" aramasını İstanbul'daki Konsept/Concept firmalarıyla karıştırıyor.
      homeTitle: "Concept Mimarlık Sakarya | Serdivan Mimarlık ve İnşaat Firması",
      homeDescription: "Serdivan, Sakarya'da mimari proje, 3B görselleştirme, inşaat ve iç mekân uygulaması. Sapanca, Arifiye ve Kocaeli'de 120'yi aşkın villa, konut ve ticari proje.",
      aboutDescription: "Mimar Muhammet Sefa Topçu'nun yürüttüğü, Serdivan merkezli mimarlık ve inşaat firması. Hizmetlerimiz, ofisimiz ve iletişim: Köprübaşı Mah. Aralık Cad. No: 27/B.",
      h1: "Concept Mimarlık İnşaat — Sakarya Serdivan'da mimari proje, inşaat ve iç mekân uygulaması",
      suffix: "Concept Mimarlık Sakarya",
      projectsTitle: "Projelerimiz — Villa, Konut ve Ticari Yapılar",
      servicesDescription: "Sakarya'da villa projesi ve yapımı, Sapanca'da villa, anahtar teslim inşaat, mimari proje, iç mimarlık, ruhsat ve proje takibi. Serdivan'daki ofisimizden."
    },

    // Değişen proje adresleri (eski slug -> yeni slug); eski bağlantılar yeni sayfaya yönlenir
    eskiAdresler: {
      "k-halid-villa": "kirkpinar-villa",
      "concept-12": "concept-12-bozaci",
      "sa-villa": "karaman-villa",
      "yazlik-konutlari": "yazlik-villa"
    },

    /* ---------- PROJELER SAYFASI SEKMELERİ ----------
       Firmanın isteği (19 Eki 2026): "Projeler / Tamamlanan projeler / Devam eden projeler" diye 3 sekme.
       Her projedeki "durum" alanı hangi sekmede görüneceğini belirler:
         durum: "tamamlanan" -> Tamamlanan Projeler     durum: "devam" -> Devam Eden Projeler
       "Projeler" sekmesinin durum'u boş olduğu için tüm projeleri gösterir (tasarımlar dahil).
    */
    projectTabs: [
      { id: "projeler",   label: "Projeler",            title: "Projeler" },
      { id: "tamamlanan", label: "Tamamlanan Projeler", title: "Tamamlanan", durum: "tamamlanan" },
      { id: "devam-eden", label: "Devam Eden Projeler", title: "Devam Eden", durum: "devam" }
    ],

    /* ---------- AÇILIŞ (HERO) ---------- */
    // Sırayla dönen başlıklar. Her başlık iki satırdır; satırları kısa tutun (en çok ~14 harf).
    headlines: [
      ["KALEM UCUNDA", "SANAT"],
      ["SANAT GERÇEKLE", "BULUŞTU"],
      ["ÖNCE ÇİZERİZ",  "SONRA YAPARIZ"],
      ["PROJEDEN",     "ANAHTARA"],
      ["SAKARYA'DA",   "YAŞAM KURARIZ"]
    ],
    // Video yolu (ör. "images/tanitim.mp4"). Boşsa aşağıdaki fotoğraf slaytı çalışır.
    heroVideo: "",
    heroVideoCaption: "",
    heroSlides: [
      // 21 Kas 2026 (Ferhat): yalnızca BİTMİŞ projelerin GERÇEK, YATAY (en az 1600 px) fotoğrafları.
      // Render ve dikey fotoğraf koymayın: tam ekranda dikey kare kırpılıp büyütülünce bulanıklaşıyor.
      { image: g("kirkpinar-01"), caption: "Kırkpınar Villa — Sapanca, tamamlandı" },
      { image: g("c12-bozaci-09"), caption: "ConcepT 12 Bozacı — Arifiye, tamamlandı" },
      { image: g("lapis-y-06"), caption: "Lapis by Dağtepe — Akyazı, tamamlandı" },
      { image: g("goynuklu-01"), caption: "Göynüklü Ömer Usta — tamamlandı" },
      { image: g("c12-bozaci-05"), caption: "ConcepT 12 Bozacı — bahçe cephesi" },
      { image: g("mt-tanta-03"), caption: "M.T Tanta İş Merkezi — Sapanca, tamamlandı" },
      { image: g("c12-bozaci-w200047"), caption: "ConcepT 12 Bozacı — teslim edilen daire" },
      { image: g("goynuklu-04"), caption: "Göynüklü Ömer Usta — cephe" },
      { image: g("goynuklu-14"), caption: "Göynüklü Ömer Usta — bahçe" }
    ],

    /* ---------- MANİFESTO ---------- */
    // [Köşeli parantez] içindeki kelimelerin altı çizilir.
    manifesto: "Bir yapıyı önce [kalemin ucunda] kurarız. Sonra aynı ekiple [temelden çatıya] inşa eder, [anahtarı] teslim edene kadar şantiyeden ayrılmayız.",
    manifestoNote: "2017'den bu yana Sakarya, Sapanca ve Kocaeli'de villa, konut, otel ve ticari yapılarda mimari projeyi, inşaatı ve iç mekânı tek elden yürütüyoruz.",

    /* ---------- BÖLÜNMÜŞ SABİT BÖLÜM (fotoğraflar akar, metin sabit kalır) ---------- */
    split: [
      {
        label: "Tasarım",
        title: "Önce ekranda görürsünüz.",
        text: "Her işe mimari proje ve üç boyutlu görselle başlarız. Cepheyi, malzemeyi, bahçeyi ve havuzu inşaat başlamadan önce birlikte görür, kararı birlikte veririz.",
        linkLabel: "Projeleri inceleyin",
        linkHref: "/projeler/",
        images: [
          g("galium-01"),
          g("alacati-01"),
          g("ks-villa-01")
        ]
      },
      {
        label: "Uygulama",
        title: "Çizdiğimizi kendimiz yaparız.",
        text: "Temel demirinden cephe kaplamasına kadar şantiyeyi kendi ekibimiz yürütür. Hangi betonun döküldüğünü, hangi katın çıkıldığını adım adım paylaşırız; iş, yapı denetim ve laboratuvar kontrolleriyle ilerler.",
        linkLabel: "Bizi tanıyın",
        linkHref: "/hakkimizda/",
        images: [
          g("kirkpinar-14"),
          g("ma-villa-y-03"),
          g("kirkpinar-02")
        ]
      }
    ],

    /* ---------- PROJELER ----------
       featured: true  -> ana sayfadaki "Öne Çıkan Projeler" listesinde görünür
       showcase: true  -> ana sayfadaki büyük kartlı vitrinde görünür
       area ya da client boş ("") bırakılırsa künyede o satır görünmez.
    */
    projects: [
      {
        slug: "kirkpinar-villa",
        title: "Kırkpınar Villa",
        tagline: "Sapanca Kırkpınar'da projesini çizip temelinden havuzuna kadar inşa ettiğimiz modern villa.",
        location: "Kırkpınar, Sapanca / Sakarya",
        year: 2024,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Özel",
        featured: true,
        showcase: true,
        cover: g("kirkpinar-01"),
        text: [
          "Sapanca Kırkpınar'daki bu villanın hem mimari projesini çizdik hem de inşaatını yaptık. Mimar: Muhammet Sefa Topçu.",
          "Antrasit ve beyaz yüzeyler, ahşap görünümlü dikey panellerle yumuşatıldı. Geniş doğramalar salonu doğrudan bahçeye ve havuza açıyor.",
          "Havuz, mermer görünümlü kenar taşları ve taşma kanalıyla aynı ekip tarafından uygulandı. Aşağıda villayı 3B projeden hafriyata, kaba inşaattan cepheye ve havuza, bitmiş hâline kadar aşama aşama görebilirsiniz."
        ],
        /* Aşama aşama galeri (28 Eki: aşama aşama gönderilen projelerde fotoğraflar aşamalara ayrılacak).
           Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0184–0252 */
        asamalar: [
          { ad: "3B Proje", gorseller: [
            genis("kirkpinar-16"),
            yatay("kirkpinar-17"),
            yatay("kirkpinar-18"),
            yatay("kirkpinar-19"),
            yatay("kirkpinar-20")
          ] },
          { ad: "Hafriyat ve Kaba İnşaat", gorseller: [
            dikey("kirkpinar-21"),
            dikey("kirkpinar-14"),
            dikey("kirkpinar-22"),
            dikey("kirkpinar-23")
          ] },
          { ad: "Cephe ve İç İşler", gorseller: [
            dikey("kirkpinar-13"),
            dikey("kirkpinar-24"),
            dikey("kirkpinar-25"),
            dikey("kirkpinar-26"),
            dikey("kirkpinar-27"),
            dikey("kirkpinar-15"),
            dikey("kirkpinar-28"),
            dikey("kirkpinar-29")
          ] },
          { ad: "Havuz", gorseller: [
            dikey("kirkpinar-30"),
            dikey("kirkpinar-31"),
            dikey("kirkpinar-32"),
            dikey("kirkpinar-33"),
            dikey("kirkpinar-09"),
            dikey("kirkpinar-10"),
            dikey("kirkpinar-11"),
            dikey("kirkpinar-12")
          ] },
          { ad: "Bitmiş Hâli", gorseller: [
            genis("kirkpinar-01"),
            dikey("kirkpinar-03"),
            dikey("kirkpinar-04"),
            dikey("kirkpinar-05"),
            dikey("kirkpinar-06"),
            dikey("kirkpinar-07"),
            dikey("kirkpinar-08"),
            dikey("kirkpinar-34"),
            dikey("kirkpinar-35"),
            genis("kirkpinar-02")
          ] }
        ]
      },
      {
        slug: "concept-15",
        title: "ConcepT 15",
        tagline: "Arifiye Arifbey'de, ortak bahçe çevresinde 2+1 ve 3+1 dairelerden oluşan konut projemiz.",
        location: "Arifbey, Arifiye / Sakarya",
        year: 2026,
        area: "3+1 (125 m²) · 2+1 (98 m²)",
        category: "Konut",
        status: "Tamamlandı · Satışta",
        durum: "tamamlanan",
        client: "Concept Mimarlık İnşaat",
        featured: true,
        showcase: true,
        cover: g("yerleske-01"),
        text: [
          "ConcepT 15, Arifiye'nin merkezinde, Arifbey'de tasarlayıp inşa ettiğimiz konut projemiz. Projede 3+1 (125 m²) ve 2+1 (98 m²) daireler bulunuyor.",
          "Bloklar ortak bir bahçe çevresinde sıralanıyor. Cepheler dokulu gri sıva ve beyaz yüzeylerle kaplandı; bina köşelerinde ahşap görünümlü kolon kaplamaları, balkonlarda beyaz sıva ve siyah korkuluklar kullanıldı. Bloklar arasında baskı beton bir yürüyüş yolu, iki yanında çim ve genç ağaçlar var.",
          "Dairelerde yerden ısıtma, LED spot aydınlatma ve 60x120 seramik zemin kaplaması bulunuyor. Fotoğraf ve videolar Ekim 2026'da çekildi. Daire seçenekleri için bizi arayabilir ya da WhatsApp'tan yazabilirsiniz.",
          "Galeriye 2026'da çekilen bitmiş blok, bahçe, giriş kapısı ve daire içi fotoğraflarıyla projenin üç boyutlu görselleri eklendi."
        ],
        gallery: [
          dikey("yerleske-02"),
          dikey("yerleske-03"),
          { video: "/images/concept-15-v2.mp4", poster: g("concept-15-v2") },
          dikey("concept-15-k1"),
          dikey("concept-15-k2"),
          dikey("yerleske-04"),
          dikey("yerleske-05"),
          { video: "/images/yerleske-tur.mp4", poster: g("yerleske-tur") },
          { video: "/images/concept-15-v1.mp4", poster: g("concept-15-v1") },
          dikey("yerleske-01"),
          dikey("concept-15-b-01"),
          dikey("concept-15-b-02"),
          dikey("concept-15-b-03"),
          dikey("concept-15-b-04"),
          dikey("concept-15-b-05"),
          dikey("concept-15-b-06"),
          dikey("concept-15-b-07"),
          dikey("concept-15-b-08"),
          dikey("concept-15-b-09"),
          dikey("concept-15-b-10"),
          dikey("concept-15-b-11"),
          dikey("concept-15-b-12"),
          dikey("concept-15-b-13"),
          yatay("concept-15-b-14"),
          yatay("concept-15-b-15"),
          yatay("concept-15-b-16"),
          genis("concept-15-b-17")
        ]
      },
      {
        slug: "concept-12-bozaci",
        title: "ConcepT 12 Bozacı",
        tagline: "Arifiye Fatih Mahallesi'nde tasarımını ve inşaatını üstlendiğimiz, 3+1 dairelerden oluşan 12 dairelik konut.",
        location: "Fatih Mah., Arifiye / Sakarya",
        year: 2025,
        area: "12 daire · 3+1 · 125 m²",
        category: "Konut",
        status: "Tamamlandı",
        client: "Concept Mimarlık İnşaat",
        durum: "tamamlanan",
        featured: true,
        showcase: true,
        cover: g("c12-bozaci-01"),
        text: [
          "ConcepT 12 Bozacı, Arifiye Fatih Mahallesi'nde tasarımını ve inşaatını kendimiz üstlendiğimiz 12 dairelik konut projemiz. Dairelerin tamamı 3+1 ve 125 m².",
          "Yapı radye temel üzerine C30 betonla inşa edildi. Dairelerde yerden ısıtma, 60x120 seramik zemin kaplaması, salon ve holde gizli ışıklı LED aydınlatma ve ebeveyn banyosu bulunuyor.",
          "Site içinde 450 m² yeşil alan ve baskı beton bir yürüyüş yolu var; açık alanlar çocukların rahatça oynayabileceği şekilde düzenlendi. Cami, okul ve marketler 5 dakikalık yürüme mesafesinde; Arifiye tren garı 7 dakika, büyükşehir terminali 2 km uzaklıkta.",
          "Galeride bitmiş bloklar, bahçe ve daire içleri ile projenin üç boyutlu tasarım görselleri yer alıyor; demir bağlama, kolon, parapet betonu ve baskı beton kareleri şantiyeden alındı."
        ],
        gallery: [
          genis("c12-bozaci-01"),
          yatay("c12-bozaci-02"),
          yatay("c12-bozaci-03"),
          genis("c12-bozaci-04"),
          yatay("c12-bozaci-05"),
          yatay("c12-bozaci-06"),
          genis("c12-bozaci-07"),
          yatay("c12-bozaci-08"),
          yatay("c12-bozaci-09"),
          genis("c12-bozaci-10"),
          yatay("c12-bozaci-11"),
          yatay("c12-bozaci-12"),
          genis("c12-bozaci-13"),
          yatay("c12-bozaci-14"),
          yatay("c12-bozaci-15"),
          genis("c12-bozaci-16"),
          genis("c12-bozaci-17"),
          dikey("concept-12-asama-03"),
          dikey("concept-12-asama-01"),
          dikey("concept-12-asama-02"),
          dikey("concept-12-teslim-01")
        ]
      },
      {
        slug: "karaman-villa",
        title: "Karaman Villa",
        tagline: "Karaman'da temelinden havuzuna kadar tüm yapımını üstlendiğimiz villa.",
        location: "Karaman, Sakarya",
        year: 2025,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        client: "Özel",
        durum: "tamamlanan",
        featured: true,
        showcase: true,
        cover: g("karaman-01"),
        text: [
          "Karaman Villa'nın mimari projesi de inşaatı da bize ait. Mimar: Muhammet Sefa Topçu.",
          "Temel C25/30 betonla atıldı; yapı denetim ve laboratuvar kontrolleri yapıldı. Kalıp, kolon, döşeme ve cephe aşamalarının her birini şantiyeden paylaştık.",
          "Gri sıva yüzeyler ahşap görünümlü kaplamayla birlikte kullanıldı. Bahçe duvarı ve havuz da aynı iş kapsamında tamamlandı.",
          "Galeride bitmiş villa ve havuzun yanı sıra cephe ve iç mekânlar için hazırladığımız üç boyutlu görseller de yer alıyor."
        ],
        gallery: [
          genis("karaman-01"),
          dikey("karaman-02"),
          dikey("karaman-03"),
          dikey("karaman-04"),
          dikey("karaman-05"),
          yatay("karaman-06"),
          yatay("karaman-07"),
          dikey("karaman-08"),
          dikey("karaman-09"),
          genis("karaman-10"),
          yatay("karaman-11"),
          yatay("karaman-12"),
          genis("karaman-13"),
          yatay("karaman-14"),
          yatay("karaman-15"),
          genis("karaman-16"),
          yatay("karaman-17"),
          yatay("karaman-18"),
          dikey("sa-villa-02"),
          dikey("sa-villa-03"),
          dikey("sa-villa-04"),
          dikey("sa-villa-05"),
          dikey("sa-villa-06"),
          dikey("sa-villa-01")
        ]
      },
      {
        slug: "goynuklu-omer-usta",
        title: "Göynüklü Ömer Usta",
        tagline: "Konak üslubunda cumbalı cephesi, saat kulesi ve bahçesiyle bir dondurma ve tatlı mekânı.",
        location: "",
        year: 2020,
        area: "",
        category: "Ticari",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Göynüklü Ömer Usta",
        featured: true,
        showcase: false,
        cover: g("goynuklu-01"),
        text: [
          "Göynüklü Ömer Usta için geleneksel konak üslubunda bir yapı ve iç mekân hayata geçirdik. Beyaz sıvalı cephede koyu ahşap çerçeveli pencereler, kemerli cumbalar ve kiremit saçaklar kullanıldı; taş kaplı subasman yapıyı zemine oturtuyor.",
          "Bahçe girişindeki kemerli kapı, desenli karo döşeli bir yürüyüş yolu ve küçük bir saat kulesi ziyaretçiyi karşılıyor. Bahçede oturma alanları ve pergolalar düzenlendi.",
          "İç mekânda cephedeki kemerli pencere motifi tavanda ve duvarlarda tekrar ediyor; vitrinler, turkuaz tezgâhlar, geometrik desenli paneller ve avizelerle bütünlüklü bir tatlıcı mekânı kuruldu."
        ],
        gallery: [
          genis("goynuklu-01"),
          dikey("goynuklu-02"),
          dikey("goynuklu-03"),
          dikey("goynuklu-05"),
          dikey("goynuklu-06"),
          dikey("goynuklu-07"),
          dikey("goynuklu-08"),
          dikey("goynuklu-09"),
          dikey("goynuklu-10"),
          yatay("goynuklu-04"),
          yatay("goynuklu-11"),
          genis("goynuklu-12"),
          yatay("goynuklu-13"),
          yatay("goynuklu-14")
        ]
      },
      {
        slug: "lapis-dagtepe",
        title: "Lapis by Dağtepe",
        tagline: "Akyazı'da Dağtepe Tekstil için cam cepheli mağaza ve merkez binası.",
        location: "Ömercikler, Akyazı / Sakarya",
        year: 2021,
        area: "",
        category: "Ticari",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Dağtepe Tekstil",
        featured: false,
        showcase: false,
        cover: g("lapis-y-01"),
        text: [
          "Akyazı Ömercikler Mahallesi'nde Dağtepe Tekstil için yürüttüğümüz Lapis projesi. Binanın dış cephesini ve iç mekânını birlikte ele aldık.",
          "Yola bakan yüzde boydan boya cam cephe, ahşap görünümlü kaplama ve koyu çerçevelerle birlikte kullanıldı; yan cepheler doğal taşla kaplandı.",
          "İç mekânda geniş açıklıklı katlar mermer görünümlü parlak zemin kaplamasıyla tamamlandı.",
          "Galeriye projenin dış cephe, ofis ve sergi alanları için hazırladığımız üç boyutlu görseller de eklendi."
        ],
        gallery: [
          genis("lapis-y-01"),
          yatay("lapis-y-02"),
          yatay("lapis-y-03"),
          genis("lapis-y-04"),
          dikey("lapis-y-05"),
          dikey("lapis-y-07"),
          yatay("lapis-y-06"),
          yatay("lapis-y-08"),
          genis("lapis-y-09"),
          yatay("lapis-y-10"),
          yatay("lapis-y-12"),
          genis("lapis-y-13"),
          yatay("lapis-y-14"),
          yatay("lapis-03"),
          genis("lapis-r-01"),
          yatay("lapis-r-02"),
          yatay("lapis-r-03"),
          genis("lapis-r-04"),
          yatay("lapis-r-05"),
          yatay("lapis-r-06"),
          genis("lapis-r-07"),
          yatay("lapis-r-08"),
          yatay("lapis-r-09"),
          genis("lapis-r-10"),
          yatay("lapis-r-11"),
          yatay("lapis-r-12"),
          genis("lapis-r-13"),
          genis("lapis-r-14")
        ]
      },
      {
        slug: "sapanca-aqua-hotel",
        title: "Sapanca Aqua Hotel & Spa",
        tagline: "Odaların, banyoların, soyunma alanlarının ve endüstriyel mutfağın tasarımı ve uygulaması.",
        location: "Sapanca / Sakarya",
        year: 2019,
        area: "",
        category: "İç Mekân",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Sapanca Aqua Hotel & Spa",
        featured: false,
        showcase: false,
        cover: g("aqua-y-01"),
        text: [
          "Sapanca Aqua Hotel & Spa'da odaları ve ortak alanları tasarladık, uygulamasını yaptık.",
          "Odalarda gri ve ahşap tonlar gizli aydınlatmayla birlikte kullanıldı; banyolarda büyük ebatlı taş görünümlü seramikler, cam duş bölmeleri ve asma lavabolar var. Aqua Park soyunma alanlarında ahşap kapaklı dolaplar ve doğal taş kaplı duvarlar uygulandı.",
          "Endüstriyel mutfakta paslanmaz tezgâhlar, raf sistemleri ve seramik kaplama yerinde uygulandı."
        ],
        gallery: [
          genis("aqua-y-01"),
          yatay("aqua-y-02"),
          yatay("aqua-y-03"),
          genis("aqua-y-04"),
          yatay("aqua-y-05"),
          yatay("aqua-y-06"),
          genis("aqua-y-07"),
          yatay("aqua-y-08"),
          yatay("aqua-y-10"),
          genis("aqua-y-11"),
          yatay("aqua-y-12"),
          yatay("aqua-y-13"),
          genis("aqua-y-14"),
          genis("aqua-b-01"),
          yatay("aqua-b-02"),
          yatay("aqua-b-03"),
          genis("aqua-b-04"),
          yatay("aqua-b-05"),
          yatay("aqua-b-06"),
          genis("aqua-b-07"),
          yatay("aqua-b-08"),
          yatay("aqua-b-09"),
          genis("aqua-b-10"),
          genis("aqua-b-11")
        ]
      },
      {
        slug: "st-villa",
        title: "S.T Villa",
        tagline: "Sapanca'da havuzlu bahçesiyle beyaz ve antrasit modern villa; yapımı sürüyor.",
        location: "Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Yapım aşamasında",
        durum: "devam",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("st-villa-01"),
        text: [
          "Sapanca'da projesini çizdiğimiz ve inşaatını sürdürdüğümüz villa. Mimar: Muhammet Sefa Topçu.",
          "Beyaz ve antrasit kütleler, ahşap görünümlü kaplamalar ve geniş doğramalar yapıyı bahçeye ve havuza açıyor; tasarım üç boyutlu görsellerle farklı açılardan çalışıldı.",
          "Şantiyede kaba inşaat tamamlandı; cephe kaplaması ve ince işler devam ediyor."
        ],
        /* Aşama aşama galeri (28 Eki). Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0434–0508 */
        asamalar: [
          { ad: "3B Proje", gorseller: [
            genis("st-villa-01"),
            yatay("st-villa-02"),
            yatay("st-villa-03"),
            genis("st-villa-04"),
            yatay("st-villa-05"),
            yatay("st-villa-06"),
            genis("st-villa-07")
          ] },
          { ad: "Temel", gorseller: [
            dikey("st-villa-15"),
            dikey("st-villa-16"),
            dikey("st-villa-17"),
            dikey("st-villa-18")
          ] },
          { ad: "Karkas ve Duvar", gorseller: [
            dikey("st-villa-19"),
            dikey("st-villa-20"),
            dikey("st-villa-21"),
            dikey("st-villa-22"),
            dikey("st-villa-23"),
            dikey("st-villa-24")
          ] },
          { ad: "Cephe", gorseller: [
            dikey("st-villa-25"),
            dikey("st-villa-26"),
            dikey("st-villa-27"),
            dikey("st-villa-28"),
            dikey("st-villa-08"),
            dikey("st-villa-09"),
            dikey("st-villa-10"),
            dikey("st-villa-29")
          ] },
          { ad: "Son Durum", gorseller: [
            dikey("st-villa-11"),
            dikey("st-villa-12"),
            dikey("st-villa-13"),
            dikey("st-villa-14")
          ] }
        ]
      },
      {
        slug: "concept-12-neviye",
        title: "ConcepT 12 Neviye",
        tagline: "Arifiye Neviye'de 2+1 ve 3+1 daireli, yapımı süren konut projesi.",
        location: "Neviye, Arifiye / Sakarya",
        year: 2026,
        area: "2+1 ve 3+1 daireler",
        category: "Konut",
        status: "Yapım aşamasında · Satışta",
        durum: "devam",
        client: "Concept Mimarlık İnşaat",
        // Satış ilanı (künyede "İlan" satırı olarak görünür)
        ilan: { label: "sahibinden.com — 2+1 daire", href: "https://www.sahibinden.com/ilan/emlak-konut-satilik-concept-12-neviye-ultra-lux-2-plus1-daire-1346277529/detay" },
        featured: false,
        showcase: false,
        cover: g("neviye-y-01"),
        text: [
          "ConcepT 12 Neviye, Arifiye Neviye'de inşaatı devam eden konut projemiz. 2+1 ve 3+1 daireler lansman döneminden itibaren satışta.",
          "Üç katlı bloklarda açık ve koyu gri yüzeyler, geniş balkonlar ve kırma çatı bir arada kullanıldı. Ekim 2026 itibarıyla kaba inşaat tamamlandı, çatı kaplaması sürüyor.",
          "Galeride projenin üç boyutlu görselleri ile şantiyeden güncel fotoğraf ve videolar yer alıyor. Güncel durum ve daire seçenekleri için bize ulaşabilirsiniz."
        ],
        gallery: [
          genis("neviye-y-01"),
          yatay("neviye-y-02"),
          yatay("neviye-y-03"),
          genis("neviye-y-04"),
          yatay("neviye-y-05"),
          yatay("neviye-y-06"),
          genis("neviye-y-07"),
          { video: "/images/neviye-v1.mp4", poster: g("neviye-v1") },
          dikey("neviye-k1"),
          dikey("neviye-k2"),
          dikey("neviye-03"),
          genis("neviye-y-08")
        ]
      },
      {
        slug: "concept-life-12",
        title: "ConcepT Life 12",
        tagline: "Tasarımını ve inşaatını üstlendiğimiz, yapımı süren iki bloklu konut projemiz.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Yapım aşamasında",
        durum: "devam",
        client: "Concept Mimarlık İnşaat",
        featured: true,
        showcase: false,
        cover: g("life12-01"),
        text: [
          "ConcepT Life 12, tasarımını ve inşaatını üstlendiğimiz, yapımı süren konut projemiz.",
          "Üç boyutlu görsellerde iki blok, beyaz bantlarla ayrılan koyu ve bej cepheler, kırma çatılar ve ortak bahçe görülüyor. Galeride iç mekân görselleri ve kaba inşaat aşamasından fotoğraflar da yer alıyor.",
          "Kasım 2026 itibarıyla kaba inşaat tamamlandı; cephede iskele kuruldu ve dış cephe yalıtımı sürüyor. Dairelerde yerden ısıtma boruları döşendi, bölme duvarlar örüldü ve sıva aşamasına geçildi."
        ],
        gallery: [
          genis("life12-01"),
          yatay("life12-02"),
          yatay("life12-03"),
          genis("life12-04"),
          yatay("life12-05"),
          yatay("life12-06"),
          genis("life12-07"),
          yatay("life12-08"),
          yatay("life12-09"),
          genis("life12-10"),
          dikey("life12-11"),
          dikey("life12-12")
        ]
      },
      {
        slug: "sa-klasik-villa",
        title: "Ş.A Villa",
        tagline: "Sütunlu girişi ve kemerli pencereleriyle klasik çizgide villa; yapımı sürüyor.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Yapım aşamasında",
        durum: "devam",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("sahin-villa-01"),
        text: [
          "Projesini çizdiğimiz ve inşaatını sürdürdüğümüz klasik çizgide bir villa. Mimar: Muhammet Sefa Topçu.",
          "Sütunlu giriş, kemerli pencereler, kat silmeleri ve geniş saçaklarla zengin bir cephe kurgulandı; üç boyutlu görsellerde bahçe ve havuz düzeni de çalışıldı.",
          "Şantiyede kaba inşaat ve dış sıva aşamaları ilerliyor."
        ],
        /* Aşama aşama galeri (28 Eki). Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0575–0601 */
        asamalar: [
          { ad: "3B Proje", gorseller: [
            genis("sahin-villa-01"),
            yatay("sahin-villa-02"),
            yatay("sahin-villa-03"),
            yatay("sahin-villa-04"),
            yatay("sahin-villa-05"),
            yatay("sahin-villa-06"),
            yatay("sahin-villa-07")
          ] },
          { ad: "Temel ve Karkas", gorseller: [
            dikey("sahin-villa-13"),
            dikey("sahin-villa-14"),
            dikey("sahin-villa-11"),
            dikey("sahin-villa-15")
          ] },
          { ad: "Duvar", gorseller: [
            dikey("sahin-villa-12"),
            dikey("sahin-villa-16")
          ] },
          { ad: "Cephe", gorseller: [
            yatay("sahin-villa-08"),
            yatay("sahin-villa-09"),
            dikey("sahin-villa-10"),
            dikey("sahin-villa-17")
          ] }
        ]
      },
      {
        slug: "galium-sitesi",
        title: "Galium Sitesi",
        tagline: "Kavakoğlu Yapı için tasarladığımız; zemin katı ticari, üç katlı konut sitesi.",
        location: "Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Kavakoğlu Yapı",
        featured: false,
        showcase: false,
        cover: g("galium-01"),
        text: [
          "Kavakoğlu Yapı için hazırladığımız Galium Sitesi tasarımı. Üç katlı bloklar sokak boyunca uzanıyor; zemin kat dükkânlara, üst katlar konutlara ayrıldı.",
          "Cephede sıcak gri sıva, koyu taş kaplama ve ahşap tonlu yüzeyler birlikte kullanıldı. Site girişi tabelalı bir kapı yapısıyla tanımlandı; bloklar arasında yeşil alanlar ve otopark düzenlendi.",
          "Görseller projenin üç boyutlu tasarım çalışmasıdır."
        ],
        gallery: [
          genis("galium-01"),
          yatay("galium-02"),
          yatay("galium-03"),
          genis("galium-04"),
          yatay("galium-05"),
          yatay("galium-06"),
          genis("galium-07"),
          yatay("galium-08"),
          yatay("galium-09"),
          genis("galium-10")
        ]
      },
      {
        slug: "ks-villa",
        title: "K.S Villa",
        tagline: "Beyaz cepheli, kemerli ve havuzlu klasik villa.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Özel",
        featured: true,
        showcase: false,
        cover: g("ks-villa-01"),
        text: [
          "Klasik çizgide tasarlayıp tamamladığımız bir villa. Beyaz cephe, kemerli pencereler, koyu kepenkler ve süslemeli kat silmeleri yapıya Akdeniz esintili bir görünüm veriyor.",
          "Bahçede kıvrımlı bir havuz, palmiyeler ve oturma alanları tasarlandı; üç boyutlu görsellerde gündüz ve akşam ışığı birlikte çalışıldı.",
          "Galeride yapım sürecinden drone fotoğrafları (istinat duvarları, kaba inşaat ve cephe) ve yeni tasarım görselleri de yer alıyor."
        ],
        gallery: [
          genis("ks-villa-01"),
          yatay("ks-villa-02"),
          yatay("ks-villa-03"),
          genis("ks-villa-05"),
          yatay("ks-villa-06"),
          yatay("ks-villa-07"),
          genis("ks-villa-08"),
          genis("ks-villa-09"),
          genis("ks-villa-b-01"),
          yatay("ks-villa-b-02"),
          yatay("ks-villa-b-03"),
          genis("ks-villa-b-04"),
          yatay("ks-villa-b-05"),
          yatay("ks-villa-b-06"),
          genis("ks-villa-b-07")
        ]
      },
      {
        slug: "alacati-gibi-sapanca",
        title: "Alaçatı Gibi Sapanca",
        tagline: "Rengârenk ahşap kepenkli, taş ve sıva cepheli, havuzlu evler.",
        location: "Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "",
        featured: false,
        showcase: false,
        cover: g("alacati-01"),
        text: [
          "Sapanca için tasarladığımız, Alaçatı evlerinden ilham alan bir konut grubu. Her ev farklı renkte ahşap kepenkler ve cumbalarla öne çıkıyor; zemin katlarda taş, üst katlarda beyaz sıva kullanıldı.",
          "Kiremit çatılı evlerin her birinin kendi bahçesi ve havuzu var; kuşbakışı görsellerde yerleşim düzeni de çalışıldı."
        ],
        gallery: [
          genis("alacati-01"),
          yatay("alacati-02"),
          yatay("alacati-03"),
          genis("alacati-04"),
          yatay("alacati-05"),
          yatay("alacati-06"),
          genis("alacati-07"),
          yatay("alacati-08"),
          yatay("alacati-09"),
          genis("alacati-10"),
          genis("alacati-11")
        ]
      },
      {
        slug: "mt-tanta-is-merkezi",
        title: "M.T Tanta İş Merkezi",
        tagline: "Sapanca'da taş kaplamalı, yuvarlak pencereli, zemin katı ticari üç katlı yapı.",
        location: "Sapanca / Sakarya",
        year: 2021,
        area: "",
        category: "Ticari",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "",
        featured: true,
        showcase: false,
        cover: g("mt-tanta-01"),
        text: [
          "Sapanca'daki M.T Tanta İş Merkezi'nin mimarlığını ve yapımını üstlendik. Mimar: Muhammet Sefa Topçu.",
          "Cephede doğal taş kaplama, beyaz söveler, kemerli balkonlar ve yuvarlak pencereler kullanıldı; zemin kat yola açılan dükkânlara ayrıldı.",
          "Galeride üç boyutlu tasarım görselleri, iç mekân çalışmaları ve temelden cepheye yapım aşamaları birlikte yer alıyor."
        ],
        /* Aşama aşama galeri (28 Eki). Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0355–0385 */
        asamalar: [
          { ad: "3B Proje ve İç Mekân", gorseller: [
            genis("mt-tanta-11"),
            yatay("mt-tanta-12"),
            yatay("mt-tanta-13"),
            yatay("mt-tanta-16"),
            yatay("mt-tanta-17"),
            yatay("mt-tanta-14"),
            yatay("mt-tanta-15")
          ] },
          { ad: "Temel ve Karkas", gorseller: [
            genis("mt-tanta-18"),
            yatay("mt-tanta-19"),
            yatay("mt-tanta-20")
          ] },
          { ad: "Duvar ve Cephe", gorseller: [
            yatay("mt-tanta-09"),
            yatay("mt-tanta-10"),
            yatay("mt-tanta-07"),
            yatay("mt-tanta-05")
          ] },
          { ad: "Bitmiş Hâli", gorseller: [
            genis("mt-tanta-01"),
            yatay("mt-tanta-02"),
            yatay("mt-tanta-03"),
            yatay("mt-tanta-04"),
            yatay("mt-tanta-06"),
            yatay("mt-tanta-08"),
            yatay("mt-tanta-21"),
            genis("ct-01")
          ] }
        ]
      },
      {
        slug: "kokumer-villalari",
        title: "Kökümer Villaları",
        tagline: "Serdivan'da doğal taş kaplamalı, silindirik kuleli villalar.",
        location: "Serdivan / Sakarya",
        year: 2021,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Özel",
        featured: true,
        showcase: false,
        cover: g("kokumer-y-01"),
        text: [
          "Kökümer Villaları'nın inşaatını ve cephe uygulamasını yürüttük. Mimar: Muhammet Sefa Topçu.",
          "Cephede doğal taş kaplama, ahşap görünümlü paneller ve koyu saçak bir arada kullanıldı; köşedeki silindirik kule yapının imzası oldu. Cephe altyapısında şase, bordex ve betopan uygulandı.",
          "Galeride üç boyutlu tasarım görselleri ile şantiyeden ve bitmiş yapıdan fotoğraflar birlikte yer alıyor."
        ],
        /* Aşama aşama galeri (28 Eki). Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0253–0292 */
        asamalar: [
          { ad: "3B Proje", gorseller: [
            genis("kokumer-y-01"),
            yatay("kokumer-y-05"),
            yatay("kokumer-y-06"),
            yatay("kokumer-y-07"),
            yatay("kokumer-y-12")
          ] },
          { ad: "Kaba İnşaat ve İskele", gorseller: [
            yatay("kokumer-y-13"),
            yatay("kokumer-y-14"),
            yatay("kokumer-y-15"),
            yatay("kokumer-y-16"),
            dikey("kokumer-03"),
            dikey("kokumer-y-17")
          ] },
          { ad: "Taş ve Ahşap Kaplama", gorseller: [
            genis("kokumer-y-10"),
            dikey("kokumer-y-08"),
            dikey("kokumer-y-09"),
            dikey("kokumer-y-18"),
            dikey("kokumer-y-19"),
            yatay("kokumer-y-11"),
            yatay("kokumer-y-20")
          ] },
          { ad: "Bitmiş Hâli", gorseller: [
            dikey("kokumer-y-02"),
            dikey("kokumer-y-03"),
            dikey("kokumer-y-04"),
            dikey("kokumer-01")
          ] }
        ]
      },
      {
        slug: "ns-villa",
        title: "N.S Villa",
        tagline: "Esentepe'de taş ve sıva cepheli, kemerli pencereli, havuzlu villa.",
        location: "Esentepe, Serdivan / Sakarya",
        year: 2020,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Özel",
        featured: true,
        showcase: false,
        cover: g("ns-villa-02"),
        text: [
          "Serdivan Esentepe'de tasarladığımız ve inşa ettiğimiz villa. Mimar: Muhammet Sefa Topçu.",
          "Kemerli pencereler, taş ve sıva yüzeyler, koyu renkli çatı ve saçaklar klasik bir villa dili kuruyor; bahçede havuz ve yürüyüş yolları düzenlendi.",
          "Galeride üç boyutlu tasarım görselleri, ahşap çatı ve cephe aşamaları ile bitmiş yapıdan bir fotoğraf yer alıyor.",
          "Firmanın bu proje adıyla paylaştığı, modern çizgide hazırlanmış bir tasarım çalışması da galeride yer alıyor."
        ],
        /* Aşama aşama galeri (28 Eki). Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0418–0433; modern tasarım 22 Eki 0476–0481 */
        asamalar: [
          { ad: "3B Proje", gorseller: [
            genis("ns-villa-01"),
            yatay("ns-villa-03"),
            yatay("ns-villa-04"),
            yatay("ns-villa-05"),
            yatay("ns-villa-06"),
            yatay("ns-villa-07"),
            yatay("ns-villa-08"),
            genis("ns-villa-11")
          ] },
          { ad: "Ahşap Çatı ve Yalıtım", gorseller: [
            genis("ns-villa-12"),
            yatay("ns-villa-09"),
            yatay("ns-villa-10")
          ] },
          { ad: "Bitmiş Hâli", gorseller: [
            genis("ns-villa-02")
          ] },
          { ad: "Modern Tasarım Çalışması", gorseller: [
            genis("ns-villa-b-01"),
            yatay("ns-villa-b-02"),
            yatay("ns-villa-b-03"),
            genis("ns-villa-b-04")
          ] }
        ]
      },
      {
        slug: "yazlik-villa",
        title: "Yazlık Villa",
        tagline: "Serdivan Yazlık'ta taş kaplamalı cephesi ve özenli iç mekânlarıyla tamamladığımız villa.",
        location: "Yazlık, Serdivan / Sakarya",
        year: 2026,
        area: "",
        category: "Konut",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "",
        featured: false,
        showcase: false,
        cover: g("yazlik-k1"),
        text: [
          "Serdivan Yazlık'ta tamamladığımız villa. Zemin katta koyu renkli doğal taş kaplama, üst katlarda gri sıva ve koyu doğramalar kullanıldı.",
          "İç mekânlarda duvar çıtaları ve kristal avizelerle klasik bir hava kuruldu; banyolarda siyah mermer görünümlü kaplamalar altın rengi armatürlerle birlikte kullanıldı.",
          "Galeride projenin üç boyutlu görselleri, iskele ve sıva aşamaları ile bitmiş yapının fotoğraf ve videoları (Ekim 2026) yer alıyor."
        ],
        gallery: [
          genis("yazlik-villa-01"),
          yatay("yazlik-villa-02"),
          yatay("yazlik-villa-03"),
          genis("yazlik-villa-04"),
          yatay("yazlik-villa-05"),
          yatay("yazlik-villa-06"),
          genis("yazlik-villa-07"),
          dikey("yazlik-villa-08"),
          dikey("yazlik-villa-09"),
          dikey("yazlik-villa-10"),
          dikey("yazlik-villa-11"),
          dikey("yazlik-villa-12"),
          dikey("yazlik-villa-13"),
          { video: "/images/yazlik-v1.mp4", poster: g("yazlik-v1") },
          dikey("yazlik-k1"),
          dikey("yazlik-k2"),
          dikey("yazlik-k6"),
          dikey("yazlik-k3"),
          dikey("yazlik-k5"),
          { video: "/images/yazlik-v2.mp4", poster: g("yazlik-v2") },
          dikey("yazlik-k4")
        ]
      },
      {
        slug: "erenler-cesmesi",
        title: "Erenler Çeşmesi",
        tagline: "Erenler'de oyma sütun başlıkları ve kemerli mermer nişleriyle uyguladığımız çeşme.",
        location: "Erenler / Sakarya",
        year: "",
        area: "",
        category: "Çeşme",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "",
        featured: false,
        showcase: false,
        cover: g("erenler-cesme-01"),
        text: [
          "Erenler'de uyguladığımız çeşme. Koyu renkli oyma sütunlar ve başlıklar, kemerli mermer nişler ve musluklarla klasik bir çizgide tasarlandı.",
          "Saçak altında desenli koyu bir tavan, gizli şerit aydınlatma ve kubbeli bir çatı bulunuyor."
        ],
        gallery: [
          dikey("erenler-cesme-01"),
          dikey("erenler-cesme-02"),
          dikey("erenler-cesme-03"),
          dikey("erenler-cesme-04")
        ]
      },
      {
        slug: "kuzuluk-mustakil-villa",
        title: "Kuzuluk Müstakil Villa",
        tagline: "Akyazı Kuzuluk'ta havuzu, kemerli kameriyesi ve bahçe yapılarıyla müstakil villa.",
        location: "Kuzuluk, Akyazı / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım ve uygulama",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kuzuluk-01"),
        text: [
          "Kuzuluk'ta müstakil bir villa ve bahçesi için hazırladığımız tasarım ve uygulama çalışması.",
          "Üç boyutlu görsellerde havuz, kameriye ve tuğla kaplı bahçe yapıları; fotoğraflarda havuzun, kilit taşı yolların ve çim bahçenin uygulaması yer alıyor."
        ],
        gallery: [
          genis("kuzuluk-01"),
          yatay("kuzuluk-02"),
          yatay("kuzuluk-03"),
          genis("kuzuluk-04"),
          yatay("kuzuluk-05"),
          yatay("kuzuluk-06"),
          genis("kuzuluk-07"),
          yatay("kuzuluk-08"),
          yatay("kuzuluk-09"),
          genis("kuzuluk-10"),
          dikey("kuzuluk-11"),
          dikey("kuzuluk-12"),
          dikey("kuzuluk-13"),
          dikey("kuzuluk-14")
        ]
      },
      {
        slug: "mahmudiye-koy-evi",
        title: "Mahmudiye Köy Evi",
        tagline: "Ahşap kirişli tavanları ve geniş camlarıyla iki katlı köy evi.",
        location: "Mahmudiye",
        year: "",
        area: "",
        category: "Konut",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("mahmudiye-01"),
        text: [
          "Mahmudiye'de yaptığımız köy evi. İki katlı yapının cephesi sade tutuldu; üst kattaki geniş cam yüzeyler ve saçak manzaraya açılıyor.",
          "İç mekânda tavanlar ahşap kirişlerle kaplandı; zeminlerde parlak gri seramik, banyolarda taş görünümlü kaplamalar kullanıldı."
        ],
        gallery: [
          dikey("mahmudiye-01"),
          dikey("mahmudiye-02"),
          dikey("mahmudiye-03"),
          dikey("mahmudiye-04"),
          dikey("mahmudiye-05"),
          dikey("mahmudiye-06"),
          dikey("mahmudiye-07"),
          dikey("mahmudiye-08"),
          dikey("mahmudiye-09"),
          dikey("mahmudiye-10")
        ]
      },
      {
        slug: "ma-villa",
        title: "M.A Villa",
        tagline: "Akyazı'da görselinden şantiyesine, taş kaplamasından bitmiş cephesine kadar yaptığımız villa.",
        location: "Akyazı / Sakarya",
        year: 2020,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("ma-villa-y-01"),
        text: [
          "M.A Villa'yı önce üç boyutlu görsellerle tasarladık, ardından Akyazı'daki şantiyesini yürüttük.",
          "Antrasit ve beyaz yüzeyler, köşelerde doğal taş kaplama ve geniş balkonlarla iki katlı bir villa kuruldu; uygulama tasarımla aynı çizgide ilerledi.",
          "Galeride temel demirinden kaba inşaata, taş kaplamadan bitmiş cepheye kadar yapım aşamaları yer alıyor."
        ],
        /* Aşama aşama galeri (28 Eki). Kaynak: whatsapp/2026-10-19-sefa/wa-19ekim/0323–0342 */
        asamalar: [
          { ad: "3B Proje", gorseller: [
            genis("ma-villa-01")
          ] },
          { ad: "Temel ve Karkas", gorseller: [
            yatay("ma-villa-y-09"),
            yatay("ma-villa-y-10"),
            genis("ma-villa-y-08")
          ] },
          { ad: "Cephe ve Taş Kaplama", gorseller: [
            yatay("ma-villa-y-02"),
            yatay("ma-villa-y-03"),
            yatay("ma-villa-y-11"),
            yatay("ma-villa-y-12"),
            yatay("ma-villa-y-05"),
            yatay("ma-villa-y-13"),
            dikey("ma-villa-y-07"),
            dikey("ma-villa-y-14")
          ] },
          { ad: "Bitmiş Cephe", gorseller: [
            genis("ma-villa-y-01"),
            yatay("ma-villa-y-04"),
            yatay("ma-villa-y-06"),
            genis("ma-villa-02")
          ] }
        ]
      },
      {
        slug: "yazlik-ikiz-villalar",
        title: "Yazlık İkiz Villalar",
        tagline: "Ahşap ve antrasit dokulu, sıra hâlinde ikiz villalar tasarımı.",
        location: "Yazlık, Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "",
        featured: false,
        showcase: false,
        cover: g("yazlik-ikiz-01"),
        text: [
          "Serdivan Yazlık'ta sıra hâlinde dizilen ikiz villalar için hazırladığımız tasarım. Beyaz ve antrasit kütleler, ahşap görünümlü kaplamalar ve geniş balkonlar bir arada kullanıldı.",
          "Vaziyet planında villaların sokak boyunca yerleşimi, bahçeleri ve otoparkları çalışıldı."
        ],
        gallery: [
          genis("yazlik-ikiz-01"),
          yatay("yazlik-ikiz-02"),
          yatay("yazlik-ikiz-03"),
          genis("yazlik-ikiz-04"),
          yatay("yazlik-ikiz-05"),
          yatay("yazlik-ikiz-06"),
          genis("yazlik-ikiz-07"),
          yatay("yazlik-ikiz-08"),
          yatay("yazlik-ikiz-09"),
          genis("yazlik-ikiz-10"),
          genis("yazlik-ikiz-11")
        ]
      },
      {
        slug: "yazlik-6-villa",
        title: "Yazlık 6 Villa",
        tagline: "Kiremit çatılı, havuzlu altı villadan oluşan site tasarımı.",
        location: "Yazlık, Serdivan / Sakarya",
        year: "",
        area: "6 villa",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "",
        featured: false,
        showcase: false,
        cover: g("yazlik-6-villa-01"),
        text: [
          "Serdivan Yazlık'ta altı villadan oluşan bir site için hazırladığımız tasarım. Kiremit kırma çatılı iki katlı villalar beyaz ve antrasit yüzeylerle tasarlandı.",
          "Her villanın kendi bahçesi ve havuzu var; vaziyet planında villaların parsele yerleşimi, otopark ve yeşil alanlar birlikte çalışıldı."
        ],
        gallery: [
          genis("yazlik-6-villa-01"),
          yatay("yazlik-6-villa-02"),
          yatay("yazlik-6-villa-03"),
          genis("yazlik-6-villa-04"),
          yatay("yazlik-6-villa-05"),
          yatay("yazlik-6-villa-06"),
          genis("yazlik-6-villa-07"),
          yatay("yazlik-6-villa-08"),
          yatay("yazlik-6-villa-09"),
          genis("yazlik-6-villa-10")
        ]
      },
      {
        slug: "neviye-villa",
        title: "Neviye Villa",
        tagline: "Havuzlu bahçesiyle beyaz ve antrasit modern villa tasarımı.",
        location: "Neviye, Arifiye / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("neviye-villa-01"),
        text: [
          "Arifiye Neviye'de bir villa için hazırladığımız tasarım. Beyaz ve antrasit yüzeyler, geniş teraslar ve cam korkuluklar yapıyı bahçeye ve havuza açıyor.",
          "Kuşbakışı görsellerde yapının arsaya yerleşimi, bahçe ve havuz düzeni de çalışıldı."
        ],
        gallery: [
          genis("neviye-villa-01"),
          yatay("neviye-villa-02"),
          yatay("neviye-villa-03"),
          genis("neviye-villa-04"),
          yatay("neviye-villa-05"),
          yatay("neviye-villa-06"),
          genis("neviye-villa-07"),
          genis("neviye-villa-08")
        ]
      },
      {
        slug: "hendek-villa",
        title: "Hendek Villa",
        tagline: "Koyu cepheli, beyaz söveli ve kemerli pencereli villa tasarımı.",
        location: "Hendek / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("hendek-villa-01"),
        text: [
          "Sakarya Hendek'te bir villa için hazırladığımız tasarım. Koyu renkli cephe, beyaz söveler ve kemerli büyük pencerelerle klasik ve modern çizgiler bir araya getirildi.",
          "Giriş merdiveni, peyzaj ve gece aydınlatması üç boyutlu görsellerle birlikte çalışıldı."
        ],
        gallery: [
          genis("hendek-villa-01"),
          yatay("hendek-villa-02"),
          yatay("hendek-villa-03"),
          genis("hendek-villa-04"),
          yatay("hendek-villa-05"),
          yatay("hendek-villa-06"),
          genis("hendek-villa-07"),
          genis("hendek-villa-08")
        ]
      },
      {
        slug: "esme-villa",
        title: "Eşme Villa",
        tagline: "Havuzlu bahçesiyle iki katlı modern villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("esme-villa-01"),
        text: [
          "Eşme Villa için hazırladığımız mimari proje ve üç boyutlu görseller. Antrasit ve taş yüzeyler, geniş balkonlar ve doğramalarla iki katlı modern bir villa kurgulandı.",
          "Kuşbakışı görsellerde yapının arsaya ve çevresindeki yollara göre yerleşimi de çalışıldı."
        ],
        gallery: [
          genis("esme-villa-01"),
          yatay("esme-villa-02"),
          yatay("esme-villa-03"),
          genis("esme-villa-04"),
          yatay("esme-villa-05"),
          yatay("esme-villa-06"),
          genis("esme-villa-07"),
          genis("esme-villa-b-01"),
          yatay("esme-villa-b-02"),
          yatay("esme-villa-b-03")
        ]
      },
      {
        slug: "akarca-villa",
        title: "Akarca Villa",
        tagline: "Taş kaplama ve geniş camlı cepheleriyle iki katlı modern villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("akarca-01"),
        text: [
          "Akarca Villa için hazırladığımız mimari proje ve üç boyutlu görseller. Taş kaplı dikey yüzeyler, geniş cam doğramalar ve yuvarlak bir pencere iki katlı yapının cephesini belirliyor."
        ],
        gallery: [
          genis("akarca-01"),
          genis("akarca-02")
        ]
      },
      {
        slug: "akif-is-yeri",
        title: "Akif M. İş Yeri",
        tagline: "Cam cepheli mağaza ve depo binasından oluşan iş yeri tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "",
        featured: false,
        showcase: false,
        cover: g("akif-01"),
        text: [
          "Akif M. için tasarladığımız iş yeri. Köşe parselde cam cepheli, iki katlı bir mağaza binası ile koyu cepheli bir depo binası bir arada kurgulandı."
        ],
        gallery: [
          genis("akif-01"),
          yatay("akif-02"),
          yatay("akif-03")
        ]
      },
      {
        slug: "apart-serdivan",
        title: "Apart Serdivan",
        tagline: "Zemin katında kafe bulunan, taş ve ahşap cepheli apart yapı tasarımı.",
        location: "Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("apart-serdivan-01"),
        text: [
          "Serdivan'da apart daireler için hazırladığımız tasarım. Üst katlarda taş ve ahşap kaplamalı cepheler ile geniş balkonlar, zemin katta şemsiyeli oturma alanı olan bir kafe yer alıyor."
        ],
        gallery: [
          genis("apart-serdivan-01"),
          yatay("apart-serdivan-02"),
          yatay("apart-serdivan-03")
        ]
      },
      {
        slug: "art-serdivan",
        title: "Art Serdivan",
        tagline: "Ortak avlu çevresinde bloklardan oluşan, A çerçeveli giriş köprüleriyle konut sitesi tasarımı.",
        location: "Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("art-serdivan-01"),
        text: [
          "Serdivan'da çok bloklu bir konut sitesi için hazırladığımız tasarım.",
          "Beyaz, antrasit ve ahşap yüzeyli bloklar ortak bir avlu çevresinde sıralanıyor; girişler A biçimli çerçevelerle taşınan, üstü yeşil köprülerle vurgulandı. Kuşbakışı görsellerde blokların arsaya yerleşimi de çalışıldı."
        ],
        gallery: [
          genis("art-serdivan-01"),
          yatay("art-serdivan-02"),
          yatay("art-serdivan-03"),
          genis("art-serdivan-04"),
          yatay("art-serdivan-05"),
          yatay("art-serdivan-06"),
          genis("art-serdivan-07"),
          yatay("art-serdivan-08"),
          yatay("art-serdivan-09"),
          genis("art-serdivan-10"),
          genis("art-serdivan-11")
        ]
      },
      {
        slug: "bsahin-at-ciftligi",
        title: "B.Şahin At Çiftliği",
        tagline: "Ahşap konutlar, ahır ve binicilik alanından oluşan at çiftliği tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Çiftlik",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("bsahin-01"),
        text: [
          "B.Şahin At Çiftliği için hazırladığımız yerleşim ve yapı tasarımı. Ormanlık bir arazide ahşap ve tuğla yüzeyli konutlar, ahır ve yuvarlak bir binicilik alanı birlikte kurgulandı."
        ],
        gallery: [
          genis("bsahin-01"),
          yatay("bsahin-02"),
          yatay("bsahin-03"),
          genis("bsahin-04"),
          genis("bsahin-05")
        ]
      },
      {
        slug: "bahcecik-villa",
        title: "Bahçecik Villa",
        tagline: "Kocaeli Bahçecik'te villalardan oluşan site projesi: Villa Liva Bahçecik.",
        location: "Bahçecik, Kocaeli",
        year: 2020,
        area: "",
        category: "Villa",
        status: "Tasarım",
        client: "Özel",
        durum: "",
        featured: false,
        showcase: false,
        cover: g("bahcecik-b-01"),
        text: [
          "Kocaeli Bahçecik'te tasarladığımız villa. Proje 2018'de başladı; görseller 2020'de güncellendi.",
          "Tuğla yüzeyler, beyaz saçak ve koyu doğramalar bir arada kullanıldı. Tasarım, bahçe düzenlemesiyle birlikte farklı açılardan görselleştirildi.",
          "Sitenin tamamı için hazırlanan görsellerde giriş kapısı, havuzlu ortak bahçe, oyun alanı ve sıra villalar birlikte görülüyor."
        ],
        gallery: [
          genis("bahcecik-b-01"),
          yatay("bahcecik-b-02"),
          yatay("bahcecik-b-03"),
          genis("bahcecik-b-04"),
          yatay("bahcecik-b-05"),
          yatay("bahcecik-b-06"),
          genis("bahcecik-b-07"),
          yatay("bahcecik-b-08"),
          yatay("bahcecik-b-09"),
          genis("bahcecik-b-10"),
          yatay("bahcecik-b-11"),
          yatay("bahcecik-b-12"),
          genis("bahcecik-b-13"),
          yatay("bahcecik-b-14"),
          yatay("bahcecik-b-15"),
          genis("bahcecik-01"),
          yatay("bahcecik-02"),
          yatay("bahcecik-03"),
          genis("bahcecik-04")
        ]
      },
      {
        slug: "ba-villa",
        title: "B.A Villa",
        tagline: "Yamaca kademeli yerleşen üç yapıdan oluşan, beyaz cepheli klasik villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: true,
        showcase: false,
        cover: g("ba-villa-01"),
        text: [
          "B.A Villa için hazırladığımız mimari proje ve üç boyutlu görseller.",
          "Yamaca kademeli olarak yerleşen üç beyaz yapı, sütunlu cepheler ve korkuluklu teraslarla klasik bir çizgide tasarlandı. Gece görsellerinde cephe ve bahçe aydınlatması da çalışıldı."
        ],
        gallery: [
          genis("ba-villa-01"),
          yatay("ba-villa-02"),
          yatay("ba-villa-03"),
          genis("ba-villa-04"),
          yatay("ba-villa-05"),
          yatay("ba-villa-06"),
          genis("ba-villa-07"),
          yatay("ba-villa-08"),
          yatay("ba-villa-09"),
          genis("ba-villa-10"),
          yatay("ba-villa-11"),
          yatay("ba-villa-12"),
          genis("ba-villa-13")
        ]
      },
      {
        slug: "beskopru",
        title: "Beşköprü",
        tagline: "Havuzlu peyzajıyla çok katlı konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("beskopru-01"),
        text: [
          "Beşköprü için hazırladığımız konut tasarımı. Yapılar, kademeli bir havuz ve peyzaj düzenlemesiyle birlikte görselleştirildi."
        ],
        gallery: [
          genis("beskopru-01"),
          genis("beskopru-02")
        ]
      },
      {
        slug: "beyler-park",
        title: "Beyler Park",
        tagline: "Ortak avlu çevresinde kırma çatılı bloklardan oluşan konut projesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("beyler-park-01"),
        text: [
          "Beyler Park için hazırladığımız konut projesi. Gri ve ahşap tonlu cepheli bloklar, kırma çatılarla örtülü ve ortak bir avlu çevresinde konumlandı.",
          "Gece ışığında hazırlanan görsellerde bahçe yolları, otopark ve kuşbakışı yerleşim de çalışıldı."
        ],
        gallery: [
          genis("beyler-park-01"),
          yatay("beyler-park-02"),
          yatay("beyler-park-03"),
          genis("beyler-park-04"),
          yatay("beyler-park-05"),
          yatay("beyler-park-06"),
          genis("beyler-park-07"),
          yatay("beyler-park-08"),
          yatay("beyler-park-09"),
          genis("beyler-park-10"),
          yatay("beyler-park-11"),
          yatay("beyler-park-12"),
          genis("beyler-park-13")
        ]
      },
      {
        slug: "beyler-bey",
        title: "Beyler Bey",
        tagline: "Zemin katı dükkânlı, üç katlı konut bloğu tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("beyler-bey-01"),
        text: [
          "Beyler Bey için hazırladığımız konut tasarımı. Zemin katta cam cepheli dükkânlar, üst katlarda beyaz ve antrasit yüzeylerle balkonlu daireler yer alıyor."
        ],
        gallery: [
          genis("beyler-bey-01"),
          yatay("beyler-bey-02"),
          yatay("beyler-bey-03"),
          genis("beyler-bey-04"),
          yatay("beyler-bey-05"),
          yatay("beyler-bey-06"),
          genis("beyler-bey-07"),
          yatay("beyler-bey-08"),
          yatay("beyler-bey-09"),
          genis("beyler-bey-10"),
          yatay("beyler-bey-11"),
          yatay("beyler-bey-12")
        ]
      },
      {
        slug: "bn-villa",
        title: "BN Villa",
        tagline: "Taş ve ahşap kaplamalı, teraslı villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("bn-villa-01"),
        text: [
          "BN Villa için hazırladığımız tasarım. Taş kaplı alt kat, ahşap dikey çıtalar ve geniş teraslar eğimli bahçeyle birlikte kurgulandı."
        ],
        gallery: [
          genis("bn-villa-01")
        ]
      },
      {
        slug: "cs-villa",
        title: "C.S Villa",
        tagline: "Ahşap ve taş detaylı, iki katlı modern villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("cs-villa-01"),
        text: [
          "C.S Villa için hazırladığımız tasarım. Antrasit çatı ve doğramalar, ahşap ve taş yüzeyler ile geniş camlı bir zemin kat bir arada kullanıldı."
        ],
        gallery: [
          genis("cs-villa-01"),
          yatay("cs-villa-02"),
          yatay("cs-villa-03")
        ]
      },
      {
        slug: "corner",
        title: "Corner",
        tagline: "Kavisli köşeleri ve dikey çıtalı cepheleriyle konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("corner-01"),
        text: [
          "Corner için hazırladığımız konut sitesi tasarımı. Kavisli köşeler, beyaz dikey çıtalar ve ahşap balkon yüzeyleri blokların karakterini oluşturuyor; kuşbakışı görselde sitenin yerleşimi görülüyor."
        ],
        gallery: [
          genis("corner-01"),
          yatay("corner-02"),
          yatay("corner-03"),
          genis("corner-04"),
          yatay("corner-05"),
          yatay("corner-06"),
          genis("corner-07"),
          genis("corner-08")
        ]
      },
      {
        slug: "dizayn",
        title: "Dizayn",
        tagline: "Ahşap ve gri panelli cepheleriyle köşe parselde konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("dizayn-01"),
        text: [
          "Dizayn için hazırladığımız konut sitesi. Ahşap görünümlü ve gri panelli cepheler, cam korkuluklu balkonlar ve koyu saçaklar bir arada kullanıldı.",
          "Görsellerde gece ve gündüz ışığıyla sokak cepheleri, giriş ve kuşbakışı yerleşim çalışıldı."
        ],
        gallery: [
          genis("dizayn-01"),
          yatay("dizayn-02"),
          yatay("dizayn-03"),
          genis("dizayn-04"),
          yatay("dizayn-05"),
          yatay("dizayn-06"),
          genis("dizayn-07"),
          yatay("dizayn-08"),
          yatay("dizayn-09"),
          genis("dizayn-10"),
          yatay("dizayn-11"),
          yatay("dizayn-12"),
          genis("dizayn-13")
        ]
      },
      {
        slug: "dugun-salonu",
        title: "Düğün Salonu",
        tagline: "Salon, gelin odası ve mescidiyle düğün salonu iç mekân tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "İç Mekân",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("dugun-salonu-01"),
        text: [
          "Bir düğün salonu için hazırladığımız iç mekân tasarımı. Tuğla ve ahşap yüzeyler, dikey bahçe duvarları ve asma bitkilerle salon, gelin odası, giriş holü ve mescit birlikte tasarlandı."
        ],
        gallery: [
          genis("dugun-salonu-01"),
          yatay("dugun-salonu-02"),
          yatay("dugun-salonu-03"),
          genis("dugun-salonu-04"),
          yatay("dugun-salonu-05"),
          yatay("dugun-salonu-06"),
          genis("dugun-salonu-07"),
          genis("dugun-salonu-08")
        ]
      },
      {
        slug: "em-dagdibi",
        title: "E.M Dağdibi",
        tagline: "Kavisli balkonlu, üç katlı konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("em-dagdibi-01"),
        text: [
          "E.M Dağdibi için hazırladığımız konut tasarımı. Kavisli beyaz balkonlar, ahşap görünümlü paneller ve cam korkuluklar cepheyi belirliyor."
        ],
        gallery: [
          genis("em-dagdibi-01"),
          yatay("em-dagdibi-02"),
          yatay("em-dagdibi-03"),
          genis("em-dagdibi-04"),
          yatay("em-dagdibi-05"),
          yatay("em-dagdibi-06")
        ]
      },
      {
        slug: "ecolak-villa",
        title: "E.Çolak Villa",
        tagline: "Kemerli pencereli, tuğla ve gri yüzeyli iki katlı villa tasarımı ve iç mekânları.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("ecolak-01"),
        text: [
          "E.Çolak Villa için hazırladığımız mimari proje ve üç boyutlu görseller. Kemerli yüksek pencereler, tuğla ve gri yüzeyler ve koyu çatı saçağı bir arada kullanıldı.",
          "Galeride villanın salon, yemek alanı ve yatak odası için hazırlanan iç mekân görselleri de yer alıyor."
        ],
        gallery: [
          genis("ecolak-01"),
          yatay("ecolak-02"),
          yatay("ecolak-03"),
          genis("ecolak-04"),
          yatay("ecolak-05"),
          yatay("ecolak-06"),
          genis("ecolak-07"),
          yatay("ecolak-08"),
          yatay("ecolak-09")
        ]
      },
      {
        slug: "muti-villa",
        title: "Muti Villa",
        tagline: "Taş kaplamalı, mavi korkuluklu ve havuzlu villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("muti-01"),
        text: [
          "Muti Villa için hazırladığımız tasarım. Taş kaplı cepheler, mavi demir korkuluklar, ahşap pergolalar ve havuzlu bir bahçe bir arada kurgulandı."
        ],
        gallery: [
          genis("muti-01"),
          yatay("muti-02"),
          yatay("muti-03"),
          genis("muti-04")
        ]
      },
      {
        slug: "e12",
        title: "E.12",
        tagline: "Klasik söveli cepheleri ve desenli balkon korkuluklarıyla konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("e12-01"),
        text: [
          "E.12 için hazırladığımız konut tasarımı. Klasik söveler ve silmeler, desenli balkon korkulukları ve kırma çatıyla geleneksel bir cephe kurgulandı."
        ],
        gallery: [
          genis("e12-01"),
          yatay("e12-02"),
          yatay("e12-03"),
          genis("e12-04"),
          yatay("e12-05"),
          yatay("e12-06"),
          genis("e12-07"),
          yatay("e12-08"),
          yatay("e12-09")
        ]
      },
      {
        slug: "ein",
        title: "E.İN",
        tagline: "Zemin katı dükkânlı, bloklardan oluşan konut projesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("ein-01"),
        text: [
          "E.İN için hazırladığımız konut projesi. Taş ve ahşap dokulu cepheler, zemin katta dükkânlar ve bloklar arasında bahçeler yer alıyor; kuşbakışı görsellerde yerleşim çalışıldı.",
          "Galeride dairelerin salon ve yatak odası için hazırlanan iç mekân görselleri de bulunuyor."
        ],
        gallery: [
          genis("ein-01"),
          yatay("ein-02"),
          yatay("ein-03"),
          genis("ein-04"),
          yatay("ein-05"),
          yatay("ein-06"),
          genis("ein-07"),
          yatay("ein-08"),
          yatay("ein-09"),
          genis("ein-10"),
          genis("ein-11")
        ]
      },
      {
        slug: "erenler-ofis",
        title: "Erenler Ofis",
        tagline: "Ahşap ve cam cepheli, dört katlı ofis binası tasarımı.",
        location: "Erenler / Sakarya",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("erenler-ofis-01"),
        text: [
          "Erenler'de bir ofis binası için hazırladığımız tasarım. Ahşap görünümlü yatay çıtalar, cam cepheler ve dikey bir kule elemanı yapının sokak cephesini oluşturuyor."
        ],
        gallery: [
          dikey("erenler-ofis-01"),
          yatay("erenler-ofis-02"),
          yatay("erenler-ofis-03"),
          yatay("erenler-ofis-04")
        ]
      },
      {
        slug: "esentepe-villa",
        title: "Esentepe Villa",
        tagline: "Eğimli arazide teraslı ve havuzlu modern villa tasarımı.",
        location: "Esentepe, Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("esentepe-01"),
        text: [
          "Esentepe'de bir villa için hazırladığımız tasarım. Eğimli araziye kademeli oturan kütleler, geniş teraslar ve havuz gece ve gündüz ışığıyla görselleştirildi."
        ],
        gallery: [
          genis("esentepe-01"),
          yatay("esentepe-02"),
          yatay("esentepe-03"),
          genis("esentepe-04"),
          yatay("esentepe-05"),
          yatay("esentepe-06"),
          genis("esentepe-07"),
          yatay("esentepe-08"),
          yatay("esentepe-09")
        ]
      },
      {
        slug: "eymen-kuzuluk",
        title: "Eymen Kuzuluk",
        tagline: "Raflı duvarları ve petek biçimli nişleriyle bir mağaza iç mekân tasarımı.",
        location: "Kuzuluk, Akyazı / Sakarya",
        year: "",
        area: "",
        category: "İç Mekân",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("eymen-01"),
        text: [
          "Kuzuluk'ta bir mağaza için hazırladığımız iç mekân tasarımı. Beyaz raf sistemleri, petek biçimli duvar nişleri, ahşap ve antrasit yüzeylerle ürünlerin öne çıktığı bir satış alanı kurgulandı."
        ],
        gallery: [
          genis("eymen-01"),
          yatay("eymen-02"),
          yatay("eymen-03"),
          genis("eymen-04")
        ]
      },
      {
        slug: "green-life",
        title: "Green Life",
        tagline: "Yeşil avlular çevresinde taş ve ahşap cepheli konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("green-life-01"),
        text: [
          "Green Life için hazırladığımız konut sitesi tasarımı. Taş kaplamalı ve ahşap detaylı bloklar, ortasında süs havuzu bulunan peyzajlı avlular çevresinde sıralanıyor.",
          "Galeride sitenin kuşbakışı yerleşimi, gece görseli ve dairelerin salon, mutfak, yatak odası ve banyo iç mekân görselleri de yer alıyor."
        ],
        gallery: [
          genis("green-life-01"),
          yatay("green-life-02"),
          yatay("green-life-03"),
          genis("green-life-04"),
          yatay("green-life-05"),
          yatay("green-life-06"),
          genis("green-life-07"),
          yatay("green-life-08"),
          yatay("green-life-09"),
          genis("green-life-10"),
          yatay("green-life-11"),
          yatay("green-life-12"),
          genis("green-life-13"),
          genis("green-life-14")
        ]
      },
      {
        slug: "gunesler-stat-yani",
        title: "Güneşler Stat Yanı",
        tagline: "Havuzlu ortak bahçe çevresinde bloklardan oluşan konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("guneslerstat-01"),
        text: [
          "Güneşler'de stadın yanındaki parsel için hazırladığımız konut sitesi tasarımı. Bloklar; havuzlar, oyun ve spor alanları ile peyzajlı ortak bir bahçe çevresinde yerleşiyor."
        ],
        gallery: [
          genis("guneslerstat-01"),
          yatay("guneslerstat-02"),
          yatay("guneslerstat-03"),
          genis("guneslerstat-04"),
          yatay("guneslerstat-05"),
          yatay("guneslerstat-06"),
          genis("guneslerstat-07"),
          yatay("guneslerstat-08"),
          yatay("guneslerstat-09"),
          genis("guneslerstat-10")
        ]
      },
      {
        slug: "h-koc",
        title: "H.Koç",
        tagline: "Köşe parselde, cam korkuluklu balkonlarıyla iki bloklu konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("hkoc-01"),
        text: [
          "H.Koç için hazırladığımız konut tasarımı. Gri ve antrasit cepheli iki blok, cam korkuluklu balkonlar ve kırma çatılarla kurgulandı; galeride daire planı da yer alıyor."
        ],
        gallery: [
          genis("hkoc-01"),
          yatay("hkoc-02"),
          yatay("hkoc-03"),
          dikey("hkoc-04"),
          yatay("hkoc-05"),
          yatay("hkoc-06"),
          yatay("hkoc-07")
        ]
      },
      {
        slug: "h-kotan-villa",
        title: "H.Kotan Villa",
        tagline: "Taş ve ahşap yüzeyli iki katlı villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("hkotan-01"),
        text: [
          "H.Kotan Villa için hazırladığımız tasarım. Taş kaplama, ahşap paneller ve geniş camlarla iki katlı bir villa kurgulandı."
        ],
        gallery: [
          genis("hkotan-01")
        ]
      },
      {
        slug: "hacimercan-havuz",
        title: "Hacımercan Havuz",
        tagline: "Havuz, ahşap teras ve oturma alanlarıyla villa bahçesi tasarımı.",
        location: "Hacımercan, Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("hacimercan-01"),
        text: [
          "Hacımercan'da bir villa bahçesi için hazırladığımız tasarım. Taşma kenarlı havuz, ahşap teraslar, oturma grupları, kapalı otopark ve bahçe yapıları birlikte ele alındı."
        ],
        gallery: [
          genis("hacimercan-01"),
          yatay("hacimercan-02"),
          yatay("hacimercan-03"),
          genis("hacimercan-04"),
          yatay("hacimercan-05"),
          yatay("hacimercan-06"),
          genis("hacimercan-07")
        ]
      },
      {
        slug: "hasbil-is-merkezi",
        title: "Hasbil İş Merkezi",
        tagline: "Cam cepheli iş merkezi ve ofis iç mekânları tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("hasbil-01"),
        text: [
          "Hasbil İş Merkezi için hazırladığımız tasarım. Cam cepheli bina ile giriş holü, açık ofis ve toplantı odası iç mekânları birlikte çalışıldı."
        ],
        gallery: [
          genis("hasbil-01"),
          yatay("hasbil-02"),
          yatay("hasbil-03"),
          genis("hasbil-04"),
          genis("hasbil-05")
        ]
      },
      {
        slug: "hendek-dugun-salonu",
        title: "Hendek Düğün Salonu",
        tagline: "Ahşap ve cam cepheli, süs havuzlu girişiyle düğün salonu tasarımı.",
        location: "Hendek / Sakarya",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("hendek-dugun-01"),
        text: [
          "Hendek'te bir düğün salonu için hazırladığımız tasarım. Ahşap kaplamalı kütleler, geniş cam yüzeyler ve süs havuzlu bir giriş meydanı kurgulandı."
        ],
        gallery: [
          genis("hendek-dugun-01"),
          yatay("hendek-dugun-02"),
          yatay("hendek-dugun-03"),
          genis("hendek-dugun-04"),
          genis("hendek-dugun-05")
        ]
      },
      {
        slug: "inci-moda-evi",
        title: "İnci Moda Evi",
        tagline: "Gelinlik mağazası için aydınlık ve sade bir iç mekân tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "İç Mekân",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("inci-moda-01"),
        text: [
          "İnci Moda Evi için hazırladığımız mağaza iç mekânı. Ahşap zemin, tuğla dokulu kolonlar, prova kabinleri ve oturma alanlarıyla gelinliklerin sergilendiği bir salon tasarlandı."
        ],
        gallery: [
          genis("inci-moda-01"),
          yatay("inci-moda-02"),
          yatay("inci-moda-03"),
          genis("inci-moda-04"),
          genis("inci-moda-05")
        ]
      },
      {
        slug: "inko-21",
        title: "İnko 21",
        tagline: "Beyaz cepheli, oyun alanlı bloklardan oluşan konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("inko21-01"),
        text: [
          "İnko 21 için hazırladığımız konut projesi. Beyaz ve ahşap tonlu bloklar, otopark, oyun alanı ve peyzajla birlikte görselleştirildi; galeride kat planı da yer alıyor."
        ],
        gallery: [
          genis("inko21-01"),
          yatay("inko21-02"),
          yatay("inko21-03"),
          genis("inko21-04"),
          yatay("inko21-05"),
          yatay("inko21-06"),
          genis("inko21-07"),
          yatay("inko21-08"),
          yatay("inko21-09"),
          genis("inko21-10")
        ]
      },
      {
        slug: "iskender-bey-konaklari",
        title: "İskender Bey Konakları",
        tagline: "Havuzlu bahçesi ve bloklarıyla konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("iskenderbey-01"),
        text: [
          "İskender Bey Konakları için hazırladığımız konut sitesi. Beyaz ve antrasit bloklar, cam korkuluklu balkonlar, havuzlu bahçe ve otopark birlikte kurgulandı.",
          "Galeride dairelerin salon, yatak odası, mutfak ve banyo iç mekân görselleri de yer alıyor."
        ],
        gallery: [
          genis("iskenderbey-01"),
          yatay("iskenderbey-02"),
          yatay("iskenderbey-03"),
          genis("iskenderbey-04"),
          yatay("iskenderbey-05"),
          yatay("iskenderbey-06"),
          genis("iskenderbey-07"),
          yatay("iskenderbey-08"),
          yatay("iskenderbey-09"),
          genis("iskenderbey-10"),
          yatay("iskenderbey-11"),
          yatay("iskenderbey-12")
        ]
      },
      {
        slug: "firin-sapanca",
        title: "Fırın Sapanca",
        tagline: "Zemin katı fırın olan dört katlı yapı tasarımı.",
        location: "Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("firin-sapanca-01"),
        text: [
          "Sapanca'da zemin katında fırın bulunan dört katlı bir yapı için hazırladığımız tasarım; gündüz ve gece görselleriyle birlikte."
        ],
        gallery: [
          genis("firin-sapanca-01"),
          yatay("firin-sapanca-02"),
          yatay("firin-sapanca-03"),
          genis("firin-sapanca-04"),
          genis("firin-sapanca-05")
        ]
      },
      {
        slug: "erenler-is-yeri",
        title: "Erenler İş Yeri",
        tagline: "Kemerli zemin katı ve teraslı üst katlarıyla ticari yapı tasarımı.",
        location: "Erenler / Sakarya",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("erenler-isyeri-01"),
        text: [
          "Erenler'de bir köşe parsel için hazırladığımız ticari yapı tasarımı. Kemerli zemin kat dükkânları, teraslı üst katlar ve gece aydınlatması birlikte çalışıldı."
        ],
        gallery: [
          genis("erenler-isyeri-01"),
          yatay("erenler-isyeri-02"),
          yatay("erenler-isyeri-03"),
          dikey("erenler-isyeri-04"),
          yatay("erenler-isyeri-05"),
          yatay("erenler-isyeri-06"),
          yatay("erenler-isyeri-07")
        ]
      },
      {
        slug: "k-kotan-is-yeri",
        title: "K.Kotan İş Yeri",
        tagline: "Kavisli çatısı ve renkli cam cephesiyle köşe binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kkotan-01"),
        text: [
          "K.Kotan İş Yeri için hazırladığımız tasarım. Kavisli çatı çizgisi, renkli cam paneller ve zemin kattaki kafe alanıyla köşe parselde dikkat çeken bir yapı kurgulandı."
        ],
        gallery: [
          genis("kkotan-01"),
          yatay("kkotan-02"),
          yatay("kkotan-03"),
          genis("kkotan-04"),
          yatay("kkotan-05"),
          yatay("kkotan-06"),
          genis("kkotan-07")
        ]
      },
      {
        slug: "karaaslan-hafriyat",
        title: "Karaaslan Hafriyat",
        tagline: "Zemin katı dükkânlı, kavisli köşeli konut bloğu tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("karaaslan-01"),
        text: [
          "Karaaslan Hafriyat için hazırladığımız tasarım. Zemin katta dükkânlar, üst katlarda cam korkuluklu balkonlu daireler ve kavisli bir köşe kurgulandı."
        ],
        gallery: [
          genis("karaaslan-01"),
          yatay("karaaslan-02"),
          yatay("karaaslan-03"),
          genis("karaaslan-04"),
          genis("karaaslan-05")
        ]
      },
      {
        slug: "karat-54",
        title: "Karat 54",
        tagline: "Havuzlu bahçe çevresinde bloklardan oluşan konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("karat54-01"),
        text: [
          "Karat 54 için hazırladığımız konut sitesi. Beyaz, antrasit ve ahşap yüzeyli bloklar; havuzlu bahçe, giriş holü ve otoparkla birlikte tasarlandı."
        ],
        gallery: [
          genis("karat54-01"),
          yatay("karat54-02"),
          yatay("karat54-03"),
          genis("karat54-04"),
          yatay("karat54-05"),
          yatay("karat54-06"),
          genis("karat54-07"),
          yatay("karat54-08"),
          yatay("karat54-09")
        ]
      },
      {
        slug: "katar-villa",
        title: "Katar Villa",
        tagline: "Geniş saçaklı, iki katlı modern villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("katar-01"),
        text: [
          "Katar Villa için hazırladığımız tasarım. Geniş saçak, cam yüzeyler ve koyu doğramalarla iki katlı modern bir villa kurgulandı."
        ],
        gallery: [
          genis("katar-01")
        ]
      },
      {
        slug: "kav-as",
        title: "KAV A.Ş",
        tagline: "Kavisli beyaz balkonlarıyla konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kav-as-01"),
        text: [
          "KAV A.Ş için hazırladığımız konut tasarımı. Tuğla ve antrasit yüzeyler, kavisli beyaz balkon bantları ve peyzajlı bahçe birlikte kurgulandı."
        ],
        gallery: [
          genis("kav-as-01"),
          yatay("kav-as-02"),
          yatay("kav-as-03"),
          genis("kav-as-04"),
          yatay("kav-as-05"),
          yatay("kav-as-06"),
          genis("kav-as-07")
        ]
      },
      {
        slug: "kav-diamond",
        title: "KAV Diamond",
        tagline: "S biçimli balkon bantları ve havuzlu avlusuyla konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kav-diamond-01"),
        text: [
          "KAV Diamond için hazırladığımız konut sitesi. Bloklar, cepheyi saran S biçimli beyaz balkon bantlarıyla öne çıkıyor; avluda havuz, oturma alanları ve yürüyüş yolları var."
        ],
        gallery: [
          genis("kav-diamond-01"),
          yatay("kav-diamond-02"),
          yatay("kav-diamond-03"),
          genis("kav-diamond-04"),
          yatay("kav-diamond-05"),
          yatay("kav-diamond-06"),
          genis("kav-diamond-07"),
          yatay("kav-diamond-08"),
          yatay("kav-diamond-09"),
          genis("kav-diamond-10")
        ]
      },
      {
        slug: "kavsut-insaat",
        title: "Kavşut İnşaat",
        tagline: "Havuzlu ortak bahçe çevresinde dalgalı balkonlu bloklar.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kavsut-01"),
        text: [
          "Kavşut İnşaat için hazırladığımız konut sitesi. Dalgalı balkon çizgili bloklar; havuz, oyun alanı ve peyzajlı ortak bahçe çevresinde yerleşiyor. Kuşbakışı görsellerde sitenin arsaya yerleşimi de çalışıldı."
        ],
        gallery: [
          genis("kavsut-01"),
          yatay("kavsut-02"),
          yatay("kavsut-03"),
          genis("kavsut-04"),
          yatay("kavsut-05"),
          yatay("kavsut-06"),
          genis("kavsut-07"),
          yatay("kavsut-08"),
          yatay("kavsut-09"),
          genis("kavsut-10")
        ]
      },
      {
        slug: "ks-is-merkezi",
        title: "K.S İş Merkezi",
        tagline: "Koyu panel cepheli, iki katlı ofis ve mağaza binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("ks-ism-01"),
        text: [
          "K.S İş Merkezi için hazırladığımız tasarım. Koyu gri panel cephe, geniş camlı zemin kat dükkânları ve üst kat ofisleriyle iki katlı bir ticari yapı kurgulandı."
        ],
        gallery: [
          genis("ks-ism-01"),
          yatay("ks-ism-02"),
          yatay("ks-ism-03"),
          genis("ks-ism-04"),
          yatay("ks-ism-05"),
          yatay("ks-ism-06"),
          genis("ks-ism-07"),
          genis("ks-ism-08")
        ]
      },
      {
        slug: "korupark-2",
        title: "Korupark 2",
        tagline: "Havuzlu bahçeli, bloklardan oluşan konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("korupark2-01"),
        text: [
          "Korupark 2 için hazırladığımız konut sitesi. Ahşap ve gri cepheli bloklar, havuz, otopark ve peyzajla birlikte görselleştirildi."
        ],
        gallery: [
          genis("korupark2-01"),
          yatay("korupark2-02"),
          yatay("korupark2-03"),
          genis("korupark2-04"),
          yatay("korupark2-05"),
          yatay("korupark2-06"),
          genis("korupark2-07"),
          genis("korupark2-08")
        ]
      },
      {
        slug: "kotan-gunesler",
        title: "Kotan Güneşler",
        tagline: "Ortak avlu çevresinde kırma çatılı bloklardan oluşan konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kotan-gunesler-01"),
        text: [
          "Kotan Güneşler için hazırladığımız konut projesi. Taş, ahşap ve beyaz yüzeyli bloklar kırma çatılarla örtüldü; galeride kuşbakışı yerleşim ve kat planları da yer alıyor."
        ],
        gallery: [
          genis("kotan-gunesler-01"),
          yatay("kotan-gunesler-02"),
          yatay("kotan-gunesler-03"),
          genis("kotan-gunesler-04"),
          yatay("kotan-gunesler-05"),
          yatay("kotan-gunesler-06"),
          genis("kotan-gunesler-07"),
          yatay("kotan-gunesler-08"),
          yatay("kotan-gunesler-09"),
          genis("kotan-gunesler-10")
        ]
      },
      {
        slug: "kotan-otel",
        title: "Kotan Otel",
        tagline: "Zemin katında restoranı olan otel binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kotan-otel-01"),
        text: [
          "Kotan Otel için hazırladığımız tasarım. Koyu cepheli otel binası, zemin kattaki restoran ve giriş saçağıyla gündüz ve gece görselleştirildi."
        ],
        gallery: [
          genis("kotan-otel-01"),
          genis("kotan-otel-02")
        ]
      },
      {
        slug: "kotanoglu-pasa-dayi",
        title: "Kotanoğlu Paşa Dayı",
        tagline: "Oyun alanlı bahçesiyle iki bloklu konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("pasa-dayi-01"),
        text: [
          "Kotanoğlu Paşa Dayı için hazırladığımız konut projesi. Antrasit ve beyaz cepheli iki blok, oyun alanı ve otoparkla birlikte tasarlandı; galeride kat planları da yer alıyor."
        ],
        gallery: [
          genis("pasa-dayi-01"),
          yatay("pasa-dayi-02"),
          yatay("pasa-dayi-03"),
          genis("pasa-dayi-04"),
          yatay("pasa-dayi-05"),
          yatay("pasa-dayi-06"),
          genis("pasa-dayi-07"),
          genis("pasa-dayi-08")
        ]
      },
      {
        slug: "kofteci-ethem",
        title: "Köfteci Ethem",
        tagline: "Cam korkuluklu teraslarıyla iki katlı yapı tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kofteci-ethem-01"),
        text: [
          "Köfteci Ethem için hazırladığımız tasarım. Açık renkli cephe, cam korkuluklu teraslar ve bahçe düzenlemesiyle iki katlı bir yapı kurgulandı."
        ],
        gallery: [
          genis("kofteci-ethem-01")
        ]
      },
      {
        slug: "kurtkoy-havuz",
        title: "Kurtköy Havuz",
        tagline: "Şezlonglu oturma alanıyla bahçe havuzu tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kurtkoy-havuz-01"),
        text: [
          "Kurtköy'de bir bahçe için hazırladığımız havuz tasarımı; oval havuz, ahşap güverte ve şezlonglu oturma alanı birlikte kurgulandı."
        ],
        gallery: [
          genis("kurtkoy-havuz-01")
        ]
      },
      {
        slug: "kurucesme-villa",
        title: "Kuruçeşme Villa",
        tagline: "Havuzlu bahçesiyle modern ve klasik iki villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kurucesme-01"),
        text: [
          "Kuruçeşme Villa için hazırladığımız iki ayrı tasarım çalışması: biri ahşap ve beyaz yüzeyli modern, diğeri klasik çizgide; ikisi de havuzlu bahçesiyle."
        ],
        gallery: [
          genis("kurucesme-01"),
          genis("kurucesme-02")
        ]
      },
      {
        slug: "locca",
        title: "Locca",
        tagline: "Klasik söveli cepheleriyle köşe parselde konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("locca-01"),
        text: [
          "Locca için hazırladığımız konut tasarımı. Beyaz cephe, desenli paneller, söveler ve balkonlarla köşe parselde üç katlı bir yapı kurgulandı."
        ],
        gallery: [
          genis("locca-01"),
          yatay("locca-02"),
          yatay("locca-03"),
          genis("locca-04"),
          yatay("locca-05"),
          yatay("locca-06")
        ]
      },
      {
        slug: "kurtkoy-is-yeri",
        title: "Kurtköy İş Yeri",
        tagline: "Kemerli cephesiyle tek katlı ticari yapı tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("kurtkoy-isyeri-01"),
        text: [
          "Kurtköy'de bir iş yeri için hazırladığımız tasarım. Kemerli büyük camlar ve açık renkli cepheyle köşe parselde tek katlı bir yapı kurgulandı."
        ],
        gallery: [
          genis("kurtkoy-isyeri-01"),
          genis("kurtkoy-isyeri-02")
        ]
      },
      {
        slug: "me-villa-ilmiye",
        title: "M.E Villa İlmiye",
        tagline: "Beşik çatılı, ahşap ve beyaz yüzeyli iki villa tasarımı.",
        location: "İlmiye, Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("me-ilmiye-01"),
        text: [
          "İlmiye'de bir arsa için hazırladığımız beşik çatılı iki villa. Ahşap kaplama, beyaz yüzeyler ve geniş camlar bahçe düzenlemesiyle birlikte görselleştirildi."
        ],
        gallery: [
          genis("me-ilmiye-01"),
          genis("me-ilmiye-02")
        ]
      },
      {
        slug: "me-villa",
        title: "M.E Villa",
        tagline: "Havuzlu bahçesiyle iki katlı villa tasarımı ve planları.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("me-villa-01"),
        text: [
          "M.E Villa için hazırladığımız tasarım. İki katlı villa, havuzlu bahçe ve teraslarla kurgulandı; galeride vaziyet planı ile zemin ve birinci kat planları da yer alıyor."
        ],
        gallery: [
          genis("me-villa-01"),
          yatay("me-villa-02"),
          yatay("me-villa-03"),
          dikey("me-villa-04"),
          dikey("me-villa-05")
        ]
      },
      {
        slug: "mam-villa",
        title: "M.A.M Villa",
        tagline: "Taş ve ahşap yüzeyli villa tasarımı ve iç mekânları.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("mam-villa-01"),
        text: [
          "M.A.M Villa için hazırladığımız tasarım. Taş ve ahşap kaplamalı iki katlı villa ile yatak odaları ve salon iç mekânları birlikte çalışıldı."
        ],
        gallery: [
          genis("mam-villa-01"),
          yatay("mam-villa-02"),
          yatay("mam-villa-03"),
          genis("mam-villa-04"),
          yatay("mam-villa-05"),
          yatay("mam-villa-06"),
          genis("mam-villa-07"),
          genis("mam-villa-08")
        ]
      },
      {
        slug: "mam-havuz",
        title: "M.A.M Havuz",
        tagline: "Kapalı havuz ve konut iç mekânları tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "İç Mekân",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("mam-havuz-01"),
        text: [
          "M.A.M Havuz için hazırladığımız tasarım. Kapalı yüzme havuzu, tek katlı bir konut ve odaların iç mekânları birlikte kurgulandı."
        ],
        gallery: [
          genis("mam-havuz-01"),
          yatay("mam-havuz-02"),
          yatay("mam-havuz-03"),
          genis("mam-havuz-04"),
          yatay("mam-havuz-05"),
          yatay("mam-havuz-06"),
          genis("mam-havuz-07"),
          yatay("mam-havuz-08"),
          yatay("mam-havuz-09"),
          genis("mam-havuz-10"),
          genis("mam-havuz-11")
        ]
      },
      {
        slug: "maq-villa",
        title: "M.A.Q Villa",
        tagline: "Eğimli arazide klasik çizgide çok katlı villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("maq-villa-01"),
        text: [
          "M.A.Q Villa için hazırladığımız tasarım. Eğimli araziye kademeli oturan, klasik söveli ve korkuluklu çok katlı bir villa kurgulandı; galeride iç mekân görselleri de yer alıyor."
        ],
        gallery: [
          genis("maq-villa-01"),
          yatay("maq-villa-02"),
          yatay("maq-villa-03"),
          genis("maq-villa-04"),
          yatay("maq-villa-05"),
          yatay("maq-villa-06"),
          genis("maq-villa-07"),
          yatay("maq-villa-08"),
          yatay("maq-villa-09")
        ]
      },
      {
        slug: "serdivan-konut",
        title: "Serdivan Konut",
        tagline: "Ahşap ve antrasit cepheli üç katlı konut tasarımı.",
        location: "Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("serdivan-konut-01"),
        text: [
          "Serdivan'da bir parsel için hazırladığımız üç katlı konut tasarımı; ahşap ve antrasit yüzeyler ile cam korkuluklu balkonlar."
        ],
        gallery: [
          genis("serdivan-konut-01")
        ]
      },
      {
        slug: "md-sapanca",
        title: "M.D Sapanca",
        tagline: "Üç bloklu, otoparklı konut sitesi tasarımı ve planları.",
        location: "Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("md-sapanca-01"),
        text: [
          "Sapanca'da üç bloklu bir konut sitesi için hazırladığımız tasarım. Gri ve beyaz cepheli bloklar, ortak otopark ve peyzajla birlikte kurgulandı; galeride vaziyet ve kat planları da yer alıyor."
        ],
        gallery: [
          genis("md-sapanca-01"),
          yatay("md-sapanca-02"),
          yatay("md-sapanca-03"),
          genis("md-sapanca-04"),
          yatay("md-sapanca-05"),
          yatay("md-sapanca-06"),
          genis("md-sapanca-07"),
          yatay("md-sapanca-08"),
          yatay("md-sapanca-09"),
          genis("md-sapanca-10")
        ]
      },
      {
        slug: "acielmali-villa",
        title: "Acıelmalı Villa",
        tagline: "Geniş saçaklı ve havuzlu, tek katlı modern villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("acielmali-01"),
        text: [
          "Acıelmalı Villa için hazırladığımız tasarım. Geniş saçaklar, cam yüzeyler, ahşap ve taş detaylar; teraslı ve havuzlu bir bahçeyle birlikte kurgulandı."
        ],
        gallery: [
          genis("acielmali-01"),
          yatay("acielmali-02"),
          yatay("acielmali-03"),
          genis("acielmali-04"),
          yatay("acielmali-05"),
          yatay("acielmali-06"),
          genis("acielmali-07"),
          genis("acielmali-08")
        ]
      },
      {
        slug: "point",
        title: "Point",
        tagline: "Oyun alanlı bahçesiyle bloklardan oluşan konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("point-01"),
        text: [
          "Point için hazırladığımız konut sitesi. Antrasit ve ahşap tonlu bloklar, sokak cepheleri, oyun alanı ve peyzajla birlikte görselleştirildi."
        ],
        gallery: [
          genis("point-01"),
          yatay("point-02"),
          yatay("point-03"),
          genis("point-04"),
          yatay("point-05"),
          yatay("point-06"),
          genis("point-07"),
          yatay("point-08"),
          yatay("point-09"),
          genis("point-10")
        ]
      },
      {
        slug: "royal",
        title: "Royal",
        tagline: "Ahşap ve beyaz cepheli bloklardan oluşan konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("royal-01"),
        text: [
          "Royal için hazırladığımız konut sitesi. Ahşap, beyaz ve antrasit yüzeyli bloklar; sokak cepheleri, kuşbakışı yerleşim ve peyzajla birlikte çalışıldı."
        ],
        gallery: [
          genis("royal-01"),
          yatay("royal-02"),
          yatay("royal-03"),
          genis("royal-04"),
          yatay("royal-05"),
          yatay("royal-06"),
          genis("royal-07"),
          yatay("royal-08"),
          yatay("royal-09"),
          genis("royal-10"),
          genis("royal-11")
        ]
      },
      {
        slug: "s-villa",
        title: "S. Villa",
        tagline: "Havuzlu bahçesiyle ahşap ve taş yüzeyli villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("s-villa-01"),
        text: [
          "S. Villa için hazırladığımız tasarım. Ahşap ve taş kaplamalı cephe, kavisli havuz ve peyzajlı bahçe gündüz ve akşam ışığıyla görselleştirildi."
        ],
        gallery: [
          genis("s-villa-01"),
          yatay("s-villa-02"),
          yatay("s-villa-03"),
          genis("s-villa-04"),
          yatay("s-villa-05"),
          yatay("s-villa-06"),
          genis("s-villa-07")
        ]
      },
      {
        slug: "sakarya-il-saglik-merkezi",
        title: "Sakarya İl Sağlık Merkezi",
        tagline: "Cam cepheli ve yeşil teraslı sağlık binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Kamu",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("il-saglik-01"),
        text: [
          "Sakarya İl Sağlık Merkezi için hazırladığımız tasarım çalışması. Cam cepheli zemin kat, taş kaplamalı üst katlar ve yeşil teraslarla kurgulandı."
        ],
        gallery: [
          genis("il-saglik-01"),
          yatay("il-saglik-02"),
          yatay("il-saglik-03")
        ]
      },
      {
        slug: "sapanca-villa",
        title: "Sapanca Villa",
        tagline: "Kavisli beyaz çerçeveli modern villalar tasarımı.",
        location: "Sapanca / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("sapanca-villa-01"),
        text: [
          "Sapanca'da bir villa grubu için hazırladığımız tasarım. Kavisli beyaz çerçeveler, ahşap yüzeyler ve havuzlu bahçeler; kuşbakışı görselde villaların yerleşimi de görülüyor."
        ],
        gallery: [
          genis("sapanca-villa-01"),
          yatay("sapanca-villa-02"),
          yatay("sapanca-villa-03"),
          genis("sapanca-villa-04"),
          yatay("sapanca-villa-05"),
          yatay("sapanca-villa-06")
        ]
      },
      {
        slug: "say",
        title: "Say",
        tagline: "Peyzajlı avlusuyla siyah-beyaz cepheli konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("say-01"),
        text: [
          "Say için hazırladığımız konut sitesi. Siyah, beyaz ve ahşap yüzeyli bloklar; peyzajlı avlu, oyun alanı ve kuşbakışı yerleşimle birlikte görselleştirildi."
        ],
        gallery: [
          genis("say-01"),
          yatay("say-02"),
          yatay("say-03"),
          genis("say-04"),
          yatay("say-05"),
          yatay("say-06"),
          genis("say-07"),
          yatay("say-08"),
          yatay("say-09"),
          genis("say-10")
        ]
      },
      {
        slug: "say-yazlik",
        title: "Say Yazlık",
        tagline: "Taş ve ahşap cepheli, havuzlu konut tasarımı.",
        location: "Yazlık, Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("say-yazlik-01"),
        text: [
          "Say Yazlık için hazırladığımız konut tasarımı; taş, ahşap ve beyaz yüzeyler, havuzlu bahçe ve tabelalı giriş."
        ],
        gallery: [
          genis("say-yazlik-01"),
          genis("say-yazlik-02")
        ]
      },
      {
        slug: "selahiye-villa",
        title: "Selahiye Villa",
        tagline: "Ahşap ve antrasit yüzeyli modern villalar tasarımı ve planları.",
        location: "Selahiye, Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("selahiye-01"),
        text: [
          "Selahiye'de bir villa grubu için hazırladığımız tasarım. Ahşap, antrasit ve beyaz yüzeyli iki katlı villalar; kuşbakışı yerleşim ile zemin ve birinci kat planları da galeride yer alıyor."
        ],
        gallery: [
          genis("selahiye-01"),
          yatay("selahiye-02"),
          yatay("selahiye-03"),
          genis("selahiye-04"),
          yatay("selahiye-05"),
          yatay("selahiye-06"),
          genis("selahiye-07"),
          yatay("selahiye-08"),
          yatay("selahiye-09"),
          genis("selahiye-10")
        ]
      },
      {
        slug: "sb-is-yeri",
        title: "S.B İş Yeri",
        tagline: "Kubbeli köşesi ve cam vitrinleriyle ticari yapı tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("sb-isyeri-01"),
        text: [
          "S.B İş Yeri için hazırladığımız tasarım. Koyu cepheli, kubbeli köşesi ve geniş cam vitrinleriyle iki katlı bir ticari yapı kurgulandı."
        ],
        gallery: [
          genis("sb-isyeri-01"),
          genis("sb-isyeri-02")
        ]
      },
      {
        slug: "serdivan-is-yeri",
        title: "Serdivan İş Yeri",
        tagline: "Desenli cephesiyle uzun bir ticari yapı tasarımı.",
        location: "Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("serdivan-isyeri-01"),
        text: [
          "Serdivan'da bir iş yeri için hazırladığımız tasarım. Ahşap ve beyaz panellerle desenli bir cephe, zemin katta dükkânlar ve otopark kurgulandı."
        ],
        gallery: [
          genis("serdivan-isyeri-01"),
          genis("serdivan-isyeri-02")
        ]
      },
      {
        slug: "shell-istasyon",
        title: "Shell İstasyon",
        tagline: "Akaryakıt istasyonu ve market binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("shell-01"),
        text: [
          "Bir Shell akaryakıt istasyonu için hazırladığımız tasarım; pompa saçağı, market binası ve yerleşim birlikte görselleştirildi."
        ],
        gallery: [
          genis("shell-01"),
          yatay("shell-02"),
          yatay("shell-03"),
          genis("shell-04")
        ]
      },
      {
        slug: "s-s-line",
        title: "S-S Line",
        tagline: "Oyun alanlı bahçesiyle bloklardan oluşan konut tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("ss-line-01"),
        text: [
          "S-S Line için hazırladığımız konut projesi. Beyaz, gri ve ahşap yüzeyli bloklar sokak cepheleri, oyun alanı ve kuşbakışı yerleşimle birlikte gece ve gündüz görselleştirildi."
        ],
        gallery: [
          genis("ss-line-01"),
          yatay("ss-line-02"),
          yatay("ss-line-03"),
          genis("ss-line-04"),
          yatay("ss-line-05"),
          yatay("ss-line-06"),
          genis("ss-line-07"),
          yatay("ss-line-08"),
          yatay("ss-line-09"),
          genis("ss-line-10"),
          yatay("ss-line-11"),
          yatay("ss-line-12")
        ]
      },
      {
        slug: "tekeler",
        title: "Tekeler",
        tagline: "Cam korkuluklu balkonlarıyla konut sitesi tasarımı ve planları.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("tekeler-01"),
        text: [
          "Tekeler için hazırladığımız konut projesi. Beyaz, antrasit ve ahşap yüzeyli bloklar; galeride vaziyet ve kat planları da yer alıyor."
        ],
        gallery: [
          genis("tekeler-01"),
          yatay("tekeler-02"),
          yatay("tekeler-03"),
          genis("tekeler-04"),
          yatay("tekeler-05"),
          yatay("tekeler-06"),
          genis("tekeler-07"),
          genis("tekeler-08")
        ]
      },
      {
        slug: "topcuoglu-53",
        title: "Topçuoğlu 53",
        tagline: "Ağaçlık arazide sıralanan havuzlu villalardan oluşan site tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("topcuoglu53-01"),
        text: [
          "Topçuoğlu 53 için hazırladığımız villa sitesi. Ahşap ve beyaz yüzeyli iki katlı villalar, havuzlu bahçeler ve site yolları kuşbakışı ve yakın görsellerle çalışıldı."
        ],
        gallery: [
          genis("topcuoglu53-01"),
          yatay("topcuoglu53-02"),
          yatay("topcuoglu53-03"),
          genis("topcuoglu53-04"),
          yatay("topcuoglu53-05"),
          yatay("topcuoglu53-06"),
          genis("topcuoglu53-07"),
          yatay("topcuoglu53-08"),
          yatay("topcuoglu53-09"),
          genis("topcuoglu53-10"),
          yatay("topcuoglu53-11"),
          yatay("topcuoglu53-12"),
          genis("topcuoglu53-13")
        ]
      },
      {
        slug: "truva",
        title: "Truva",
        tagline: "Kavisli cepheli, zemin katı kafeli konut binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("truva-01"),
        text: [
          "Truva için hazırladığımız konut projesi. Kavisli köşeler, desenli korkuluklar ve zemin kattaki kafe ile köşe parselde çok katlı bir yapı kurgulandı.",
          "Galeride spor salonu, kapalı havuz ve otopark iç mekân görselleri de yer alıyor."
        ],
        gallery: [
          genis("truva-01"),
          yatay("truva-02"),
          yatay("truva-03"),
          dikey("truva-04"),
          yatay("truva-05"),
          yatay("truva-06"),
          yatay("truva-07"),
          genis("truva-08"),
          yatay("truva-09"),
          yatay("truva-10"),
          genis("truva-11"),
          yatay("truva-12"),
          yatay("truva-13"),
          genis("truva-14"),
          genis("truva-15")
        ]
      },
      {
        slug: "on-7-hotel",
        title: "On 7 Hotel",
        tagline: "Yeşil cepheli otel binası ve oda iç mekânları tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("on7-01"),
        text: [
          "On 7 Hotel için hazırladığımız tasarım. Taş ve dikey bahçe kaplı cephe, süs havuzlu giriş meydanı ve oda iç mekânları birlikte çalışıldı."
        ],
        gallery: [
          genis("on7-01"),
          yatay("on7-02"),
          yatay("on7-03"),
          genis("on7-04"),
          yatay("on7-05"),
          yatay("on7-06"),
          genis("on7-07"),
          yatay("on7-08"),
          yatay("on7-09"),
          genis("on7-10"),
          yatay("on7-11"),
          yatay("on7-12"),
          genis("on7-13")
        ]
      },
      {
        slug: "tuzla-apartman",
        title: "Tuzla Apartman",
        tagline: "Kavisli balkonlu, üç katlı apartman tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("tuzla-apt-01"),
        text: [
          "Tuzla Apartman için hazırladığımız tasarım. Kavisli beyaz balkonlar, cam korkuluklar ve ahşap detaylarla köşe parselde üç katlı bir yapı kurgulandı."
        ],
        gallery: [
          genis("tuzla-apt-01"),
          yatay("tuzla-apt-02"),
          yatay("tuzla-apt-03"),
          genis("tuzla-apt-04"),
          genis("tuzla-apt-05")
        ]
      },
      {
        slug: "usl-city",
        title: "USL City",
        tagline: "Havuzlu bahçesiyle konut sitesi tasarımı, planları ve iç mekânları.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("usl-city-01"),
        text: [
          "USL City için hazırladığımız konut sitesi. Antrasit ve ahşap cepheli bloklar havuzlu bir bahçe çevresinde yerleşiyor; galeride kat planları ve daire iç mekânları da yer alıyor."
        ],
        gallery: [
          genis("usl-city-01"),
          yatay("usl-city-02"),
          yatay("usl-city-03"),
          genis("usl-city-04"),
          yatay("usl-city-05"),
          yatay("usl-city-06"),
          genis("usl-city-07"),
          yatay("usl-city-08"),
          yatay("usl-city-09"),
          genis("usl-city-10")
        ]
      },
      {
        slug: "ud-konut",
        title: "Ü.D Konut",
        tagline: "Kemerli cepheli bina ve uzun konut bloğu tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("ud-konut-01"),
        text: [
          "Ü.D için hazırladığımız konut tasarımı. Kemerli büyük pencereli bir yapı ile cam korkuluklu balkonlu uzun bir konut bloğu birlikte çalışıldı."
        ],
        gallery: [
          genis("ud-konut-01"),
          yatay("ud-konut-02"),
          yatay("ud-konut-03"),
          genis("ud-konut-04"),
          yatay("ud-konut-05"),
          yatay("ud-konut-06"),
          genis("ud-konut-07")
        ]
      },
      {
        slug: "vk-villa",
        title: "V.K Villa",
        tagline: "Sarmaşıklı terasları ve gizli aydınlatmasıyla villa tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("vk-villa-01"),
        text: [
          "V.K Villa için hazırladığımız tasarım. Beyaz ve taş yüzeyler, sarmaşıklı teraslar ve saçak altı aydınlatmasıyla iki katlı bir villa kurgulandı."
        ],
        gallery: [
          genis("vk-villa-01"),
          yatay("vk-villa-02"),
          yatay("vk-villa-03"),
          genis("vk-villa-04")
        ]
      },
      {
        slug: "vox",
        title: "Vox",
        tagline: "Avlulu bloklardan oluşan konut sitesi tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("vox-01"),
        text: [
          "Vox için hazırladığımız konut sitesi. Ahşap ve antrasit yüzeyli bloklar ortak bir avlu çevresinde yerleşiyor; kuşbakışı görsellerde sitenin planı da görülüyor."
        ],
        gallery: [
          genis("vox-01"),
          yatay("vox-02"),
          yatay("vox-03"),
          genis("vox-04"),
          yatay("vox-05"),
          yatay("vox-06"),
          genis("vox-07"),
          yatay("vox-08"),
          yatay("vox-09"),
          genis("vox-10")
        ]
      },
      {
        slug: "work-in",
        title: "Work In",
        tagline: "Ahşap çıtalı cephesiyle ofis ve dükkân binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("work-in-01"),
        text: [
          "Work In için hazırladığımız tasarım. Ahşap çıtalı ve cam cepheli, zemin katı dükkânlı bir ticari yapı köşe parselde kurgulandı."
        ],
        gallery: [
          genis("work-in-01"),
          yatay("work-in-02"),
          yatay("work-in-03"),
          genis("work-in-04"),
          yatay("work-in-05"),
          yatay("work-in-06")
        ]
      },
      {
        slug: "yanikkoy-villa",
        title: "Yanıkköy Villa",
        tagline: "Havuzlu bahçesiyle modern villa tasarımı ve iç mekânları.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("yanikkoy-01"),
        text: [
          "Yanıkköy'de bir villa için hazırladığımız tasarım. Gri, ahşap ve beyaz yüzeyli iki katlı villa; havuz, teras ve bahçeyle birlikte kurgulandı.",
          "Galeride salon, mutfak ve yatak odası iç mekân görselleri de yer alıyor."
        ],
        gallery: [
          genis("yanikkoy-01"),
          yatay("yanikkoy-02"),
          yatay("yanikkoy-03"),
          genis("yanikkoy-04"),
          yatay("yanikkoy-05"),
          yatay("yanikkoy-06"),
          genis("yanikkoy-07"),
          yatay("yanikkoy-08"),
          yatay("yanikkoy-09"),
          genis("yanikkoy-10"),
          yatay("yanikkoy-11"),
          yatay("yanikkoy-12")
        ]
      },
      {
        slug: "yaprakpen",
        title: "Yaprakpen",
        tagline: "Yeşil cepheli fabrika ve ofis binası tasarımı.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("yaprakpen-01"),
        text: [
          "Yaprakpen için hazırladığımız tasarım. Dikey bahçe panelleri ve ahşap çerçeveli cephesiyle bir üretim ve ofis binası kurgulandı."
        ],
        gallery: [
          genis("yaprakpen-01"),
          yatay("yaprakpen-02"),
          yatay("yaprakpen-03")
        ]
      },
      {
        slug: "balikesir-apartman",
        title: "Balıkesir Apartman",
        tagline: "Teraslı apartman tasarımı ve daire iç mekânları.",
        location: "Balıkesir",
        year: "",
        area: "",
        category: "Konut",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("balikesir-apt-01"),
        text: [
          "Balıkesir'de bir apartman için hazırladığımız tasarım. Teraslı ve bahçeli bina ile salon, yatak odası, mutfak ve banyo iç mekânları birlikte çalışıldı."
        ],
        gallery: [
          genis("balikesir-apt-01"),
          yatay("balikesir-apt-02"),
          yatay("balikesir-apt-03"),
          genis("balikesir-apt-04"),
          yatay("balikesir-apt-05"),
          yatay("balikesir-apt-06"),
          genis("balikesir-apt-07"),
          yatay("balikesir-apt-08"),
          yatay("balikesir-apt-09")
        ]
      },
      {
        slug: "yazlik-12",
        title: "Yazlık 12",
        tagline: "Havuzlu ve ateş çukurlu bahçeleriyle villa sitesi tasarımı.",
        location: "Yazlık, Serdivan / Sakarya",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("yazlik12-01"),
        text: [
          "Yazlık 12 için hazırladığımız villa sitesi. Geniş saçaklı iki katlı villalar, havuzlu ve ateş çukurlu bahçeler ve site girişi gece ve gündüz ışığıyla görselleştirildi."
        ],
        gallery: [
          genis("yazlik12-01"),
          yatay("yazlik12-02"),
          yatay("yazlik12-03"),
          genis("yazlik12-04"),
          yatay("yazlik12-05"),
          yatay("yazlik12-06"),
          genis("yazlik12-07"),
          yatay("yazlik12-08"),
          yatay("yazlik12-09"),
          genis("yazlik12-10"),
          yatay("yazlik12-11"),
          yatay("yazlik12-12"),
          genis("yazlik12-13"),
          genis("yazlik12-14")
        ]
      },
      {
        slug: "zk-villa",
        title: "Z.K Villa",
        tagline: "Tek katlı taş ve ahşap yüzeyli villa tasarımı ve iç mekânları.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım",
        durum: "",
        client: "Özel",
        featured: false,
        showcase: false,
        cover: g("zk-villa-01"),
        text: [
          "Z.K Villa için hazırladığımız tasarım. Taş ve ahşap kaplamalı, tek katlı bir villa ile terası, girişi ve iç mekânları birlikte kurgulandı."
        ],
        gallery: [
          genis("zk-villa-01"),
          yatay("zk-villa-02"),
          yatay("zk-villa-03"),
          genis("zk-villa-04"),
          yatay("zk-villa-05"),
          yatay("zk-villa-06"),
          genis("zk-villa-07"),
          yatay("zk-villa-08"),
          yatay("zk-villa-09"),
          genis("zk-villa-10"),
          yatay("zk-villa-11"),
          dikey("zk-villa-12")
        ]
      },
      {
        slug: "world-of-bakery",
        title: "World of Bakery",
        tagline: "Serdivan'da klasik çizgili vitrini ve iç mekânıyla bir pastane.",
        location: "Serdivan / Sakarya",
        year: 2021,
        area: "",
        category: "Ticari",
        status: "Tamamlandı",
        client: "World of Bakery",
        durum: "tamamlanan",
        featured: false,
        showcase: false,
        cover: g("bakery-01"),
        text: [
          "Serdivan'daki World of Bakery'nin dış cephe ve iç mekân uygulaması. Beyaz, çıtalı vitrin mekâna klasik bir pastane kimliği veriyor.",
          "İç mekânda aydınlatma, tezgâh ve oturma alanı aynı çizgide tasarlandı ve yerinde uygulandı."
        ],
        gallery: [
          dikey("bakery-02"),
          dikey("bakery-03"),
          dikey("bakery-04"),
          dikey("bakery-01")
        ]
      },
      {
        slug: "akyazi-villa",
        title: "Akyazı Villa",
        tagline: "Akyazı Topağaç'ta antrasit cepheli, iki katlı müstakil ev.",
        location: "Topağaç, Akyazı / Sakarya",
        year: 2021,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        client: "Özel",
        durum: "tamamlanan",
        featured: false,
        showcase: false,
        cover: g("akyazi-villa-02"),
        text: [
          "Akyazı Topağaç'taki bu villanın projesi ve yapımı firmamıza ait. Mimar: Muhammet Sefa Topçu.",
          "Antrasit sıva, beyaz söveler ve geniş balkonla sade bir cephe kuruldu."
        ],
        gallery: [
          dikey("akyazi-villa-01"),
          dikey("akyazi-villa-03")
        ]
      },
      {
        slug: "na-villa",
        title: "N.A Villa",
        tagline: "Esentepe'de geniş bir bahçenin içinde müstakil villa.",
        location: "Esentepe, Serdivan / Sakarya",
        year: 2021,
        area: "",
        category: "Villa",
        status: "Tamamlandı",
        client: "Özel",
        durum: "tamamlanan",
        featured: false,
        showcase: false,
        cover: g("na-villa-02"),
        text: [
          "Serdivan Esentepe'de, geniş bir bahçenin içine yerleşen villa. Kalıp aşamasından cepheye kadar inşaat sürecini biz yürüttük.",
          "Yapı, bahçedeki yürüyüş yolları ve peyzajla birlikte ele alındı."
        ],
        gallery: [
          genis("na-villa-02"),
          genis("na-villa-03")
        ]
      },
      {
        slug: "zt-tekstil",
        title: "Z.T Tekstil",
        tagline: "Köşe başındaki mağazanın ahşap görünümlü cephe ve saçak kaplaması.",
        location: "",
        year: "",
        area: "",
        category: "Ticari",
        status: "Tamamlandı",
        durum: "tamamlanan",
        client: "Z.T Tekstil",
        featured: false,
        showcase: false,
        cover: g("zt-tekstil-01"),
        text: [
          "Z.T Tekstil mağazasının cephesini yeniledik. Zemin kattaki vitrinler ahşap görünümlü panellerle çerçevelendi; saçak altı da aynı malzemeyle kaplandı.",
          "Üst kattaki koyu renkli cephe ve geniş camlarla mağaza, bulunduğu köşede belirgin bir görünüm kazandı."
        ],
        gallery: [
          dikey("zt-tekstil-01"),
          dikey("zt-tekstil-02")
        ]
      },
      {
        slug: "dag-evi",
        title: "Dağ Evi",
        tagline: "Eğimli arazide, ahşap ve koyu metal yüzeylerle tasarlanan dağ evi.",
        location: "Sapanca / Sakarya",
        year: 2020,
        area: "",
        category: "Villa",
        status: "Tasarım",
        client: "Özel",
        durum: "",
        featured: false,
        showcase: false,
        cover: g("dag-evi-01"),
        text: [
          "Sapanca'da eğimli ve ağaçlık bir arazi için tasarladığımız dağ evi. Yapı yamaca oturur; ahşap ve koyu metal yüzeyler doğayla aynı tonda tutuldu.",
          "Geniş teras ve boydan boya camlar manzaraya açılıyor. Tasarım, üç boyutlu görsellerle farklı açılardan çalışıldı."
        ],
        gallery: [
          genis("dag-evi-02"),
          yatay("dag-evi-03"),
          yatay("dag-evi-04"),
          genis("dag-evi-01")
        ]
      },
      {
        slug: "bungalov-evleri",
        title: "Bungalov Evleri",
        tagline: "A çatılı ahşap bungalovlar: tasarımından iç mekânın son dokunuşuna kadar.",
        location: "",
        year: "",
        area: "",
        category: "Villa",
        status: "Tasarım + uygulama",
        client: "Özel",
        durum: "",
        featured: false,
        showcase: false,
        cover: g("bungalov-w051103"),
        text: [
          "Doğayla iç içe konaklama için tasarladığımız ve uyguladığımız bungalov evler. A çatılı ahşap gövdeler, geniş cam cepheler ve teraslar bu yapıların ortak dili.",
          "İç mekânlarda ahşap tavan kirişleri, taş ve tuğla dokulu duvarlar, asma kat yatak odaları ve oturma köşeleri kullandık; bazı bungalovlarda özel havuz ve gece aydınlatmalı cepheler var.",
          "Galerinin sonundaki havuzlu beyaz bungalov görselleri üç boyutlu tasarım çalışmasıdır."
        ],
        gallery: [
          yatay("bungalov-w051106"),
          yatay("bungalov-w051121"),
          dikey("bungalov-w051104"),
          dikey("bungalov-w051107"),
          dikey("bungalov-w051108"),
          dikey("bungalov-w051110"),
          dikey("bungalov-w051111"),
          yatay("bungalov-w051119"),
          dikey("bungalov-w051112"),
          dikey("bungalov-w051113"),
          dikey("bungalov-w051115"),
          yatay("bungalov-w051116"),
          dikey("bungalov-w051117"),
          yatay("bungalov-w051118"),
          dikey("bungalov-w051120"),
          yatay("bungalov-w051122"),
          dikey("bungalov-w051123"),
          dikey("bungalov-w051105"),
          dikey("bungalov-w051114"),
          yatay("bungalov-w051100"),
          yatay("bungalov-w051101"),
          yatay("bungalov-w051102"),
          yatay("bungalov-w051124"),
          yatay("bungalov-w051125"),
          yatay("bungalov-w051126"),
          yatay("bungalov-w051127"),
          yatay("bungalov-w051103")
        ]
      },
      {
        slug: "kac-konutlari",
        title: "Kaç A.Ş Konutları",
        tagline: "İç avlu ve su öğesi çevresinde kurgulanan konut yerleşkesi tasarımı.",
        location: "Kocaeli",
        year: 2020,
        area: "",
        category: "Konut",
        status: "Tasarım",
        client: "Kaç A.Ş",
        durum: "",
        featured: false,
        showcase: false,
        cover: g("kac-01"),
        text: [
          "Kocaeli'de Kaç A.Ş için hazırladığımız konut yerleşkesi tasarımı. Bloklar, ortadaki avluyu ve su öğesini çevreleyecek şekilde yerleştirildi.",
          "Cephede beyaz, kıvrılan balkon bantları koyu yüzeylerle birlikte kullanıldı; her daireye geniş bir açık alan bırakıldı."
        ],
        gallery: [
          genis("kac-02"),
          yatay("kac-03"),
          yatay("kac-01")
        ]
      },
      {
        slug: "yaylalilar",
        title: "Yaylalılar",
        tagline: "Erenler'de ahşap ve koyu yüzeyli konut bloğu tasarımı.",
        location: "Erenler / Sakarya",
        year: 2020,
        area: "",
        category: "Konut",
        status: "Tasarım",
        client: "Özel",
        durum: "",
        featured: false,
        showcase: false,
        cover: g("yaylalilar-b-01"),
        text: [
          "Erenler'de bir konut bloğu için hazırladığımız cephe ve kütle tasarımı.",
          "Derin balkonlar, ahşap görünümlü kaplama ve koyu çerçevelerle yatay bir cephe düzeni kuruldu.",
          "Galeride sitenin girişi, bloklar arasındaki yollar ve gece görselleri yer alıyor."
        ],
        gallery: [
          yatay("yaylalilar-02"),
          yatay("yaylalilar-01"),
          genis("yaylalilar-b-01"),
          yatay("yaylalilar-b-02"),
          yatay("yaylalilar-b-03"),
          genis("yaylalilar-b-04"),
          yatay("yaylalilar-b-05"),
          yatay("yaylalilar-b-06"),
          genis("yaylalilar-b-07"),
          yatay("yaylalilar-b-08"),
          yatay("yaylalilar-b-09"),
          genis("yaylalilar-b-10"),
          yatay("yaylalilar-b-11"),
          yatay("yaylalilar-b-12"),
          genis("yaylalilar-b-13"),
          yatay("yaylalilar-b-14"),
          yatay("yaylalilar-b-15")
        ]
      },
      {
        slug: "sakmar",
        title: "Sakmar",
        tagline: "Desenli metal cephesiyle ticari yapı tasarımı.",
        location: "Sakarya",
        year: 2020,
        area: "",
        category: "Ticari",
        status: "Tasarım",
        client: "Sakmar",
        durum: "",
        featured: false,
        showcase: false,
        cover: g("sakmar-b-01"),
        text: [
          "Sakmar için hazırladığımız ticari yapı tasarımı.",
          "Üst katları saran desenli koyu cephe yapıya tek parça bir görünüm veriyor; zemin kat ise yola tümüyle açılıyor."
        ],
        gallery: [
          yatay("sakmar-02"),
          yatay("sakmar-01"),
          genis("sakmar-b-01"),
          yatay("sakmar-b-02"),
          yatay("sakmar-b-03"),
          genis("sakmar-b-04")
        ]
      }
    ],

    /* ---------- HİZMETLER ---------- */
    // href (7 Ara 2026): satır, o hizmetin kendi sayfasına bağlanır (aşağıdaki hizmetSayfalari). Boşsa Hakkımızda'ya gider.
    services: [
      { title: "Mimari Proje", short: "Arsanıza özel villa, konut ve ticari yapı.", text: "Arsanıza ve ihtiyacınıza göre mimari proje hazırlıyoruz: villa, konut, site ve ticari yapılar. Proje çizimi, cephe tasarımı ve proje takibini aynı ekip yürütür.", href: "/hizmetler/mimari-proje/" },
      { title: "3 Boyutlu Görselleştirme", short: "Yapıyı inşaattan önce görün.", text: "Cepheyi, malzemeyi, bahçeyi ve havuzu üç boyutlu görsellerle önceden görürsünüz. Kararlar şantiyede değil, tasarım masasında verilir.", href: "/hizmetler/villa-projesi-ve-yapimi/" },
      { title: "İnşaat ve Taahhüt", short: "Temelden anahtar teslimine.", text: "Çizdiğimiz yapıyı kendi ekibimizle inşa ediyoruz. Temel, kaba inşaat, yalıtım, şap ve ince işlerin her aşamasını paylaşır, işi anahtar teslim tamamlarız.", href: "/hizmetler/anahtar-teslim-insaat/" },
      { title: "İç Mekân Tasarım ve Uygulama", short: "Konut, otel, mağaza ve ofis.", text: "İç mekânı tasarlar ve yerinde uygularız: mutfak, banyo, asma tavan ve gizli ışık, seramik, boya ve dekorasyon.", href: "/hizmetler/ic-mimarlik-ve-uygulama/" },
      { title: "Cephe Tasarımı ve Uygulaması", short: "Taş, tuğla ve panel kaplamalar.", text: "Yeni ya da mevcut yapılarda cephe tasarımı ve uygulaması: doğal taş, kültür tuğlası, bordex ve betopan kaplamalar." },
      { title: "Tadilat ve Ek Yapılar", short: "Veranda, havuz, yenileme.", text: "Mevcut evlere veranda ve havuz ekliyor, mutfak ve banyo yeniliyor, eski yapıları baştan ele alıyoruz." }
    ],

    /* ---------- HİZMET SAYFALARI (7 Ara 2026, SEO yol haritası madde 9) ----------
       Her biri /hizmetler/<slug>/ adresinde ayrı sayfa olur (araclar/uret.js üretir); /hizmetler/ hepsini listeler.
       baslik: sayfadaki ana başlık · seoBaslik: Google'da görünen başlık (sonuna " | Concept Mimarlık Sakarya" eklenir)
       seoAciklama: Google açıklaması (en çok ~160 harf) · kisa: alt bilgideki ve proje künyesindeki kısa ad · tanim: hizmet listelerindeki tek satırlık açıklama
       ozet: başlığın altındaki "kısaca" paragrafı (yapay zekâ aramaları bu tür doğrudan cevapları alıntılar)
       bolumler: { baslik, metin: [paragraflar], liste: [maddeler], sirali: true ise numaralı liste }
       sss: sık sorulan sorular { s: soru, c: cevap } · projeler: ilgili projelerin slug'ları · ilgili: diğer hizmet slug'ları
       Kural: fiyat, süre ve teyit edilmemiş bilgi yazılmaz; örnekler sitedeki proje metinlerinden alınır.
    */
    hizmetlerGiris: "Serdivan'daki ofisimizden Sakarya ve Kocaeli'de mimari proje, üç boyutlu görselleştirme, inşaat ve iç mekân uygulaması yapıyoruz. Her hizmetin nasıl yürüdüğünü, sık sorulan soruları ve örnek projelerimizi aşağıdaki sayfalarda bulabilirsiniz.",
    hizmetSayfalari: [
      {
        slug: "villa-projesi-ve-yapimi",
        kisa: "Villa projesi ve yapımı",
        tanim: "Projeden anahtar teslimine, Sakarya'da villa.",
        baslik: "Sakarya'da villa projesi ve villa yapımı",
        seoBaslik: "Villa Projesi ve Villa Yapımı",
        seoAciklama: "Sakarya'da villa projesi ve yapımı: imar, 3B tasarım, ruhsat, şantiye ve anahtar teslim aynı ekipte. Kırkpınar, Karaman ve Kökümer villalarımızı inceleyin.",
        kapak: g("kirkpinar-01"),
        bolgeler: ["Serdivan", "Sapanca", "Arifiye", "Akyazı", "Adapazarı", "Erenler"],
        ozet: "Concept Mimarlık İnşaat, Sakarya'da villanın mimari projesini çizer, üç boyutlu görsellerle sizinle birlikte netleştirir ve inşaatını kendi ekibiyle anahtar teslim tamamlar. Sapanca, Serdivan, Akyazı ve Karaman'da villalar tasarlayıp inşa ettik; projelerin mimarı Muhammet Sefa Topçu'dur.",
        bolumler: [
          { baslik: "Çizen de yapan da aynı ekip",
            metin: [
              "Villa işlerinde en çok yaşanan sorun, projeyi çizenle inşaatı yapanın ayrı olmasıdır: şantiyede projede olmayan kararlar verilir, sorumluluk paylaşılamaz. Biz villanın mimari projesini çizer, aynı ekiple inşa ederiz.",
              "Sapanca'daki Kırkpınar Villa'da, Karaman Villa'da ve Akyazı'daki M.A Villa'da tasarımı yapan ekip şantiyeyi de yürüttü. Böylece üç boyutlu görselde onaylanan cephe, malzeme ve bahçe düzeni bitmiş yapıda aynen karşınıza çıkar."
            ] },
          { baslik: "Önce üç boyutlu görürsünüz",
            metin: [
              "Cepheyi, malzemeyi, bahçeyi ve havuzu inşaat başlamadan üç boyutlu görsellerle birlikte çalışırız. Taş mı sıva mı, ahşap görünümlü kaplama mı; havuz nereye, teras ne büyüklükte: bu kararlar tasarım masasında verilir, şantiyede değiştirmek gerekmez.",
              "Proje sayfalarımızda aynı villanın 3B görselini ve bitmiş hâlini yan yana görebilirsiniz; Karaman Villa'da iç mekânlar da önce görselle tasarlandı."
            ] },
          { baslik: "Villa yapımı adım adım", sirali: true,
            liste: [
              "Arsa ve imar: belediyeden alınan imar durumuna, arsanın eğimine, yönüne ve manzarasına bakarız.",
              "Mimari proje ve 3B: plan, cephe, bahçe ve havuz üç boyutlu görsellerle netleşir.",
              "Ruhsat: zemin etüdü, statik, elektrik ve mekanik projelerle ruhsat dosyası hazırlanır; proje takibini biz yürütürüz.",
              "Kaba inşaat: hafriyat, temel, karkas ve çatı; beton dökümleri yapı denetim ve laboratuvar kontrolleriyle ilerler.",
              "Cephe ve ince işler: yalıtım, cephe kaplaması, doğramalar, yerden ısıtma, şap, seramik ve boya.",
              "Havuz, bahçe ve teslim: havuz, bahçe duvarı ve çevre düzeniyle birlikte anahtar teslim."
            ] },
          { baslik: "Sakarya'da sağlam temel",
            metin: [
              "Sakarya deprem riski yüksek bir il. Bu yüzden zemin etüdü ve statik proje bizim için işin başıdır. Karaman Villa'nın temeli C25/30 betonla atıldı ve yapı denetim ile laboratuvar kontrollerinden geçti; ConcepT 12 Bozacı radye temel üzerine C30 betonla yükseldi.",
              "Temel demirinden cephe kaplamasına kadar her aşamayı fotoğraf ve videoyla paylaşırız; işveren, villasının temelinde ne olduğunu bilir."
            ] },
          { baslik: "Modern de klasik de",
            metin: [
              "Antrasit ve beyaz yüzeyli, geniş camlı modern villalar (Kırkpınar Villa, S.T Villa), doğal taş kaplamalı ve silindirik kuleli yapılar (Kökümer Villaları), sütunlu girişli, kemerli pencereli klasik villalar (K.S Villa, Ş.A Villa) tasarladık ve inşa ettik. Üslubu sizin isteğiniz ve arsanın karakteri belirler."
            ] }
        ],
        sss: [
          { s: "Villa projesi ve inşaatını aynı firmaya vermenin avantajı ne?", c: "Tasarım kararları şantiyede kaybolmaz. Projeyi çizen ekip uygulamayı da yürüttüğü için sorumluluk tek yerde toplanır; bir değişiklik gerekirse önce görselde denenir, sonra uygulanır." },
          { s: "Villa yapımının maliyeti neye göre belirlenir?", c: "Arsanın durumu, villanın büyüklüğü ve kat sayısı, malzeme seçimleri, havuz ve bahçe gibi kalemler maliyeti belirler. Arsanızın bilgileri ve istekleriniz netleşince projeye özel teklif hazırlarız." },
          { s: "Villa ne kadar sürede biter?", c: "Süre; yapının büyüklüğüne, zemine, ruhsat sürecine ve mevsime bağlıdır. Takvimi projenize göre baştan konuşuruz; inşaat boyunca her aşamayı fotoğraf ve videoyla paylaşırız." },
          { s: "Hangi bölgelerde villa yapıyorsunuz?", c: "Serdivan'daki ofisimizden Sakarya'da çalışıyoruz. Sapanca, Serdivan, Akyazı ve Karaman'da tamamladığımız ve yapımı süren villalar var; Kocaeli'de de tasarım projelerimiz bulunuyor." },
          { s: "Havuz ve bahçe de işin içinde mi?", c: "Evet. Kırkpınar Villa'nın havuzunu mermer görünümlü kenar taşları ve taşma kanalıyla, Karaman Villa'nın bahçe duvarını ve havuzunu villayla aynı iş kapsamında yaptık." },
          { s: "Villamı inşaat başlamadan görebilir miyim?", c: "Evet. Cepheyi, iç mekânları, bahçeyi ve havuzu üç boyutlu görsellerle önceden gösteririz; kararlarınızı görsel üzerinde verirsiniz." }
        ],
        projeler: ["kirkpinar-villa", "karaman-villa", "st-villa", "sa-klasik-villa", "kokumer-villalari", "ks-villa", "ma-villa", "ns-villa"],
        ilgili: ["sapanca-villa-yapimi", "anahtar-teslim-insaat", "mimari-proje", "ruhsat-ve-proje-takibi"]
      },
      {
        slug: "sapanca-villa-yapimi",
        kisa: "Sapanca'da villa yapımı",
        tanim: "Göl çevresinin imar koşullarına uygun villa.",
        baslik: "Sapanca'da villa yapımı",
        seoBaslik: "Sapanca'da Villa Yapımı ve Villa Projesi",
        seoAciklama: "Sapanca'da villa yapımı: göl çevresinde imar koşulları, eğimli arazi, 3B tasarım, havuz ve anahtar teslim. Kırkpınar Villa'yı yapan ekipten.",
        kapak: g("kirkpinar-02"),
        bolgeler: ["Sapanca"],
        ozet: "Concept Mimarlık İnşaat, Sapanca'da villaların mimari projesini çizip inşaatını yapıyor. Kırkpınar'da projesini çizip havuzuna kadar inşa ettiğimiz villa tamamlandı, S.T Villa'nın yapımı sürüyor; Sapanca'da bir otelin oda ve ortak alanlarını ve bir iş merkezini de uyguladık.",
        bolumler: [
          { baslik: "Sapanca'da arsa: önce imar durumu",
            metin: [
              "Sapanca Gölü bir içme suyu kaynağı olduğu için gölün çevresindeki parsellerin bir bölümü koruma alanlarında kalır; buralarda yapılaşma koşulları daha sıkıdır. Aynı mahallede bile iki parselin izin verilen inşaat alanı, kat yüksekliği ve çekme mesafeleri farklı olabilir.",
              "Bu yüzden Sapanca'daki işlere belediyeden alınan imar durumu belgesini ve arsanın yerini inceleyerek başlarız. Villanın büyüklüğü ve yerleşimi bu sınırlar içinde, manzarayı ve güneşi en iyi alacak şekilde çizilir."
            ] },
          { baslik: "Eğimli ve ağaçlık arazide tasarım",
            metin: [
              "Kırkpınar, İlmiye ve Hacımercan gibi bölgelerde arsalar çoğu zaman eğimli ve ağaçlıktır. Dağ Evi tasarımımızda yapıyı yamaca oturttuk; ahşap ve koyu metal yüzeyleri doğayla aynı tonda tuttuk, geniş teras ve boydan boya camlarla manzaraya açtık.",
              "Eğimli arazide zemin etüdü, istinat duvarları ve yağmur suyunun yönetimi tasarımın parçasıdır; bunları mimari projeyle birlikte ele alırız."
            ] },
          { baslik: "Göl iklimine uygun malzeme",
            metin: [
              "Sapanca'da kışlar nemli ve yağışlı geçer; ısı ve su yalıtımı, doğrama seçimi ve cephe malzemesi bu yüzden önemlidir. Kırkpınar Villa'da antrasit ve beyaz yüzeyleri ahşap görünümlü dikey panellerle birlikte kullandık; geniş doğramalar salonu doğrudan bahçeye ve havuza açıyor."
            ] },
          { baslik: "Havuz ve bahçe villayla birlikte",
            metin: [
              "Sapanca'daki villalarda bahçe ve havuz, yapının kendisi kadar önemlidir. Kırkpınar Villa'nın havuzunu mermer görünümlü kenar taşları ve taşma kanalıyla aynı ekip uyguladı. Hacımercan'daki bir villa bahçesi için de taşma kenarlı havuz, ahşap teraslar, oturma alanları ve kapalı otopark tasarladık."
            ] },
          { baslik: "Sapanca'daki işlerimiz",
            liste: [
              "Kırkpınar Villa: projesini çizdiğimiz ve temelinden havuzuna kadar inşa ettiğimiz modern villa (tamamlandı).",
              "S.T Villa: havuzlu bahçesiyle beyaz ve antrasit modern villa (yapımı sürüyor).",
              "Sapanca Aqua Hotel & Spa: odaların, banyoların, soyunma alanlarının ve endüstriyel mutfağın tasarımı ve uygulaması.",
              "M.T Tanta İş Merkezi: taş kaplamalı, zemin katı ticari üç katlı yapının mimarlığı ve yapımı.",
              "Alaçatı Gibi Sapanca, Dağ Evi, M.E Villa İlmiye: Sapanca için hazırladığımız tasarımlar."
            ] }
        ],
        sss: [
          { s: "Sapanca'da göl kenarına villa yapılabilir mi?", c: "Gölün çevresindeki koruma alanlarında yapılaşma ya hiç yoktur ya da sınırlıdır; koşullar parselin göle uzaklığına ve imar planına göre değişir. Kesin cevabı parselin imar durumu belgesi verir; ada ve parsel bilginizi gönderirseniz birlikte bakarız." },
          { s: "Sapanca'da villanın hem projesini hem inşaatını yapıyor musunuz?", c: "Evet. Kırkpınar Villa'nın projesini çizip inşaatını tamamladık; S.T Villa'da da projeyi biz çizdik ve inşaatı sürdürüyoruz." },
          { s: "Sapanca'nın hangi bölgelerinde çalıştınız?", c: "Kırkpınar, İlmiye ve Hacımercan'da projelerimiz var; S.T Villa, M.T Tanta İş Merkezi ve Sapanca Aqua Hotel & Spa da Sapanca'da. Ofisimiz Serdivan'da, Sapanca'ya yakın." },
          { s: "Villamı inşaat bitmeden görebilir miyim?", c: "Evet. Cephe, iç mekân, bahçe ve havuz üç boyutlu görsellerle önceden çalışılır; inşaat sürerken her aşamayı fotoğraf ve videoyla paylaşırız." },
          { s: "Mevcut evime havuz ya da veranda ekletebilir miyim?", c: "Evet. Mevcut evlere veranda ve havuz ekliyor, mutfak ve banyo yeniliyoruz; ekin projesini ve uygulamasını birlikte yaparız." }
        ],
        projeler: ["kirkpinar-villa", "st-villa", "sapanca-aqua-hotel", "mt-tanta-is-merkezi", "dag-evi", "alacati-gibi-sapanca", "hacimercan-havuz", "me-villa-ilmiye"],
        ilgili: ["villa-projesi-ve-yapimi", "ruhsat-ve-proje-takibi", "ic-mimarlik-ve-uygulama"]
      },
      {
        slug: "anahtar-teslim-insaat",
        kisa: "Anahtar teslim inşaat",
        tanim: "Proje, ruhsat, şantiye ve ince işler tek ekipte.",
        baslik: "Sakarya'da anahtar teslim inşaat",
        seoBaslik: "Anahtar Teslim İnşaat",
        seoAciklama: "Sakarya'da anahtar teslim inşaat: mimari proje, ruhsat, kaba inşaat, cephe, yerden ısıtma ve ince işler tek ekipte. ConcepT 12 ve ConcepT 15'i yapan ekipten.",
        kapak: g("c12-bozaci-09"),
        bolgeler: ["Serdivan", "Arifiye", "Sapanca", "Akyazı", "Adapazarı", "Erenler"],
        ozet: "Anahtar teslim inşaatta işveren arsasını ve isteklerini getirir; mimari projeden ruhsata, kaba inşaattan ince işlere kadar her aşamayı tek ekip yürütür ve yapı kullanıma hazır teslim edilir. Concept Mimarlık İnşaat villaları ve kendi konut projelerini (ConcepT 12 Bozacı, ConcepT 15) Sakarya'da bu şekilde tamamladı.",
        bolumler: [
          { baslik: "Anahtar teslim ne demek?",
            metin: [
              "Anahtar teslim, bir yapının projesinin, inşaatının ve iç işlerinin tek bir yüklenici tarafından yürütülüp kullanıma hazır hâlde teslim edilmesidir. İşveren ayrı ayrı mimar, kalıpçı, tesisatçı ve seramikçi aramaz; tek muhatabı vardır.",
              "İşin hangi kalemleri kapsadığı her projede sözleşmeyle netleşir. Bizde kapsam genellikle aşağıdaki aşamaların tamamıdır."
            ] },
          { baslik: "Kapsama neler girer?",
            liste: [
              "Mimari proje ve üç boyutlu görseller",
              "Ruhsat için gereken projeler ve belediyedeki proje takibi",
              "Hafriyat, temel, karkas, duvar ve çatı",
              "Isı ve su yalıtımı, cephe kaplaması (doğal taş, kültür tuğlası, bordex, betopan)",
              "Tesisat, yerden ısıtma ve şap",
              "Seramik, boya, asma tavan ve gizli ışık, mutfak ve banyo",
              "Bahçe duvarı, havuz ve çevre düzeni"
            ] },
          { baslik: "Kendi konut projelerimizde de aynı yöntem",
            metin: [
              "Arifiye Fatih Mahallesi'ndeki ConcepT 12 Bozacı'yı tasarlayıp inşa ettik: 12 daire, hepsi 3+1 ve 125 m²; radye temel, C30 beton, yerden ısıtma, 60x120 seramik, salon ve holde gizli ışıklı LED aydınlatma ve 450 m² yeşil alan.",
              "Arifbey'deki ConcepT 15'te 3+1 (125 m²) ve 2+1 (98 m²) daireler yerden ısıtma ve LED spot aydınlatmayla tamamlandı. ConcepT 12 Neviye ve ConcepT Life 12'nin yapımı sürüyor."
            ] },
          { baslik: "Şantiyeyi saklamayız",
            metin: [
              "Temel demirinden cephe kaplamasına kadar her aşamayı fotoğraf ve videoyla paylaşırız; işveren, yapısının hangi gün hangi aşamada olduğunu bilir.",
              "Proje sayfalarımızda bu aşamaları sırasıyla görebilirsiniz: ConcepT Life 12'de temel, karkas, cephe ve iskele, yerden ısıtma, duvar ve sıva aşamaları yayında."
            ] }
        ],
        sss: [
          { s: "Anahtar teslim inşaatta işverenin yapması gereken ne?", c: "Arsanın tapu ve imar bilgileri gibi resmi belgeleri ve isteklerinizi bize iletmeniz yeterli. Tasarım kararlarını üç boyutlu görseller üzerinden birlikte veririz; proje, şantiye ve teslimi biz yürütürüz." },
          { s: "Malzemeleri ben seçebilir miyim?", c: "Evet. Cephe kaplaması, seramik, doğrama ve renkler gibi seçimleri üç boyutlu görseller üzerinde birlikte yaparız." },
          { s: "İnşaat sürerken işin durumunu nasıl takip ederim?", c: "Her aşamayı fotoğraf ve videoyla paylaşırız; beton dökümleri yapı denetim ve laboratuvar kontrolleriyle ilerler." },
          { s: "Yalnızca kaba inşaat, cephe ya da iç mekân işi de alıyor musunuz?", c: "Evet. Örneğin Kökümer Villaları'nın inşaatını ve cephe uygulamasını yürüttük, Z.T Tekstil'in mağaza cephesini yeniledik, Sapanca Aqua Hotel & Spa'nın odalarını ve ortak alanlarını uyguladık." },
          { s: "Hangi tür yapıları anahtar teslim yapıyorsunuz?", c: "Villa ve müstakil evler, apartman ve konut siteleri ile iş merkezi gibi ticari yapılar. Sapanca'daki M.T Tanta İş Merkezi'nin mimarlığını ve yapımını üstlendik." }
        ],
        projeler: ["concept-12-bozaci", "concept-15", "concept-life-12", "concept-12-neviye", "karaman-villa", "mt-tanta-is-merkezi", "yazlik-villa", "kirkpinar-villa"],
        ilgili: ["villa-projesi-ve-yapimi", "ruhsat-ve-proje-takibi", "ic-mimarlik-ve-uygulama"]
      },
      {
        slug: "mimari-proje",
        kisa: "Mimari proje",
        tanim: "Plan, cephe ve 3B görsellerle mimari proje.",
        baslik: "Serdivan ve Adapazarı'nda mimari proje",
        seoBaslik: "Mimari Proje — Serdivan ve Adapazarı",
        seoAciklama: "Serdivan ve Adapazarı'nda mimari proje çizimi: villa, apartman ve ticari yapı; 3B görselleştirme ve cephe tasarımı. 120'yi aşkın projesi olan ekip.",
        kapak: g("ks-villa-01"),
        bolgeler: ["Serdivan", "Adapazarı", "Sapanca", "Arifiye", "Akyazı", "Erenler", "Hendek"],
        ozet: "Concept Mimarlık İnşaat, Serdivan'daki ofisinde villa, apartman, konut sitesi ve ticari yapıların mimari projesini çizer; cepheyi ve iç mekânı üç boyutlu görsellerle önceden gösterir. Projelerin mimarı Muhammet Sefa Topçu'dur; 2017'den bu yana Sakarya ve Kocaeli'de 120'yi aşkın proje hazırladık.",
        bolumler: [
          { baslik: "Mimari proje neleri kapsar?",
            metin: [
              "Mimari proje; yapının kat planlarını, kesitlerini, görünüşlerini ve vaziyet planını içerir ve ruhsat dosyasının temelidir. Biz bunu arsanın imar koşullarıyla ve sizin yaşam biçiminizle birlikte ele alırız: kaç oda olacağı, salonun nereye bakacağı, otopark, bahçe ve terasın nasıl kullanılacağı."
            ] },
          { baslik: "Üç boyutlu görselleştirme",
            metin: [
              "Her projeye üç boyutlu görselle başlarız. Cepheyi, malzemeyi, gündüz ve akşam ışığını, bahçeyi ve havuzu inşaattan önce görürsünüz. K.S Villa'da gündüz ve akşam ışığını birlikte çalıştık; ConcepT Life 12'nin görsellerinde iki blok, cephe renkleri ve ortak bahçe birlikte görülüyor.",
              "Kararlar şantiyede değil, tasarım masasında verilir; bu da hem zamandan hem maliyetten tasarruf sağlar."
            ] },
          { baslik: "Cephe tasarımı",
            metin: [
              "Yeni ya da mevcut yapılarda cephe tasarlıyor ve uyguluyoruz: doğal taş, kültür tuğlası, bordex ve betopan kaplamalar. Kökümer Villaları'nda doğal taş ve silindirik kule, M.T Tanta İş Merkezi'nde taş kaplama ve yuvarlak pencereler, Göynüklü Ömer Usta'da cumbalı konak üslubu bu çalışmalardan bazıları."
            ] },
          { baslik: "Hangi yapılar için proje çiziyoruz?",
            liste: [
              "Villa ve müstakil ev: modern, klasik ya da taş ağırlıklı",
              "Apartman ve konut sitesi: ConcepT 12, ConcepT 15 ve ConcepT Life 12 gibi kendi projelerimiz dahil",
              "Ticari yapılar: iş merkezi, mağaza, kafe, otel ve düğün salonu",
              "Cephe yenileme ve ek yapılar: veranda, havuz, yeni cephe"
            ] },
          { baslik: "Proje çizildikten sonra",
            metin: [
              "Mimari proje bittiğinde isterseniz inşaatı da biz yaparız; Kırkpınar Villa, Karaman Villa ve ConcepT 12 Bozacı bu şekilde tamamlandı. Projeyi çizen ekibin uygulamayı da yürütmesi, tasarımın şantiyede korunmasının en sağlam yoludur."
            ] }
        ],
        sss: [
          { s: "Mimari proje ile 3B görsel arasındaki fark ne?", c: "Mimari proje; planlar, kesitler ve görünüşlerden oluşan, ruhsat için belediyeye verilen teknik çizimlerdir. 3B görsel ise aynı yapının malzemesi, rengi ve ışığıyla gerçeğe yakın görüntüsüdür; kararları kolaylaştırır." },
          { s: "Mimari proje ruhsat için yeterli mi?", c: "Tek başına yetmez. Ruhsat için mimari projenin yanında zemin etüdü raporu ile statik, elektrik ve mekanik projeler de gerekir. Bu projelerin hazırlanmasını ve belediyedeki proje takibini koordine ederiz." },
          { s: "Mimari proje için hangi bilgiler gerekir?", c: "Arsanın ada ve parsel bilgisi, tapu ve belediyeden alınan imar durumu. Ardından kaç oda, kaç kat, otopark, havuz gibi isteklerinizi konuşuruz." },
          { s: "Yalnızca proje çizdirebilir miyim?", c: "Evet, yalnızca mimari proje ve üç boyutlu görsel hazırladığımız işler de var. Projeler sayfamızdaki tasarımların bir bölümü bu tür çalışmalar." },
          { s: "Mevcut binamın cephesini yenileyebilir misiniz?", c: "Evet. Cephe tasarımını yapıp uyguluyoruz; Z.T Tekstil'in mağaza cephesini ahşap görünümlü panellerle yeniledik." }
        ],
        projeler: ["ks-villa", "concept-life-12", "kokumer-villalari", "mt-tanta-is-merkezi", "goynuklu-omer-usta", "alacati-gibi-sapanca", "dag-evi", "concept-15"],
        ilgili: ["villa-projesi-ve-yapimi", "ruhsat-ve-proje-takibi", "ic-mimarlik-ve-uygulama"]
      },
      {
        slug: "ic-mimarlik-ve-uygulama",
        kisa: "İç mimarlık ve uygulama",
        tanim: "Konut, otel, kafe ve mağaza iç mekânları.",
        baslik: "İç mimarlık ve iç mekân uygulaması",
        seoBaslik: "İç Mimarlık ve İç Mekân Uygulaması",
        seoAciklama: "Sakarya'da iç mimarlık ve uygulama: konut, otel, kafe ve mağaza iç mekânları. Mutfak, banyo, asma tavan, gizli ışık ve seramik; tasarlayan ekip uygular.",
        kapak: g("c12-bozaci-11"),
        bolgeler: ["Serdivan", "Sapanca", "Arifiye", "Akyazı", "Adapazarı"],
        ozet: "Concept Mimarlık İnşaat iç mekânı tasarlar ve yerinde uygular: konutlarda mutfak, banyo, asma tavan ve gizli ışık; otel, kafe ve mağazalarda mekânın bütün kimliği. Sapanca Aqua Hotel & Spa'nın odaları ve ortak alanları, Serdivan'daki World of Bakery ve Göynüklü Ömer Usta bu işlerden bazıları.",
        bolumler: [
          { baslik: "Önce görsel, sonra uygulama",
            metin: [
              "İç mekânı da önce üç boyutlu görsellerle tasarlarız: renkler, malzemeler, aydınlatma ve mobilya yerleşimi uygulamadan önce görülür. Karaman Villa'da cephe ve iç mekânlar önce üç boyutlu görsellerle çalışıldı; villanın inşaatını da aynı ekip yaptı."
            ] },
          { baslik: "Konut iç mekânı",
            metin: [
              "ConcepT 12 Bozacı'nın dairelerinde yerden ısıtma, 60x120 seramik zemin, salon ve holde gizli ışıklı LED aydınlatma ve ebeveyn banyosu uyguladık. Serdivan Yazlık'taki villada duvar çıtaları ve kristal avizelerle klasik bir hava kurduk; banyolarda siyah mermer görünümlü kaplamaları altın rengi armatürlerle kullandık.",
              "Mahmudiye'deki köy evinde tavanları ahşap kirişlerle kapladık; zeminlerde parlak gri seramik, banyolarda taş görünümlü kaplamalar kullandık."
            ] },
          { baslik: "Otel, kafe ve mağaza",
            metin: [
              "Sapanca Aqua Hotel & Spa'da odalarda gri ve ahşap tonları gizli aydınlatmayla birlikte kullandık; banyolarda büyük ebatlı taş görünümlü seramik, cam duş bölmeleri ve asma lavabolar, soyunma alanlarında ahşap kapaklı dolaplar ve doğal taş kaplı duvarlar uyguladık. Endüstriyel mutfakta paslanmaz tezgâhlar ve raf sistemleri yerinde kuruldu.",
              "Serdivan'daki World of Bakery'de beyaz, çıtalı vitrin, aydınlatma, tezgâh ve oturma alanı aynı çizgide tasarlandı. Göynüklü Ömer Usta'da cephedeki kemerli pencere motifi tavanda ve duvarlarda tekrar ediyor; vitrinler, turkuaz tezgâhlar ve avizelerle bütünlüklü bir mekân kuruldu."
            ] },
          { baslik: "Uygulamada neler yapıyoruz?",
            liste: [
              "Mutfak ve banyo tasarımı ve yenilemesi",
              "Asma tavan ve gizli ışık",
              "Seramik ve zemin kaplamaları",
              "Boya, duvar çıtası ve dekoratif yüzeyler",
              "Vitrin, tezgâh ve ticari mekân donanımı",
              "Dekorasyon ve aydınlatma seçimi"
            ] }
        ],
        sss: [
          { s: "İç mimarlık ile dekorasyon arasındaki fark nedir?", c: "Dekorasyon mobilya, renk ve aksesuar seçimidir. İç mimarlık ise mekânın planını, tavanını, aydınlatmasını, ıslak hacimlerini ve malzemelerini birlikte tasarlar; uygulama da buna göre yapılır." },
          { s: "Yalnızca iç mekân işi alıyor musunuz?", c: "Evet. Sapanca Aqua Hotel & Spa'da odaları ve ortak alanları, Serdivan'daki World of Bakery'de vitrini ve iç mekânı tasarlayıp uyguladık." },
          { s: "Banyo ve mutfak yenileme yapıyor musunuz?", c: "Evet. Mevcut evlerde mutfak ve banyoyu yeniliyor, gerekirse tesisatı, seramiği ve aydınlatmayı baştan ele alıyoruz." },
          { s: "İç mekânı uygulamadan önce görebilir miyim?", c: "Evet. Renk, malzeme ve aydınlatmayı üç boyutlu görsellerle önceden gösteririz; kararları görsel üzerinde verirsiniz." },
          { s: "Otel, kafe ve mağaza gibi ticari mekânlarda çalışıyor musunuz?", c: "Evet. Otel odaları ve endüstriyel mutfak, pastane, tatlıcı ve tekstil mağazası gibi ticari mekânları tasarlayıp uyguladık." }
        ],
        projeler: ["sapanca-aqua-hotel", "world-of-bakery", "goynuklu-omer-usta", "lapis-dagtepe", "karaman-villa", "yazlik-villa", "concept-12-bozaci", "mahmudiye-koy-evi"],
        ilgili: ["mimari-proje", "anahtar-teslim-insaat", "villa-projesi-ve-yapimi"]
      },
      {
        slug: "ruhsat-ve-proje-takibi",
        kisa: "Ruhsat ve proje takibi",
        tanim: "İmar durumundan iskâna, adım adım.",
        baslik: "Ruhsat ve proje takibi",
        seoBaslik: "Yapı Ruhsatı ve Proje Takibi",
        seoAciklama: "Sakarya'da yapı ruhsatı adım adım: imar durumu, zemin etüdü, mimari ve mühendislik projeleri, yapı denetim, ruhsat ve iskân. Proje takibini biz yürütürüz.",
        kapak: g("karaman-06"),
        bolgeler: ["Serdivan", "Adapazarı", "Sapanca", "Arifiye", "Akyazı", "Erenler"],
        ozet: "Bir yapının ruhsatı; imar durumu, zemin etüdü, mimari ve mühendislik projeleri ve yapı denetim sözleşmesiyle belediyeye yapılan başvurunun onaylanmasıyla alınır. Concept Mimarlık İnşaat mimari projeyi çizer; zemin etüdü ve mühendislik projelerinin hazırlanmasını ve belediyedeki proje takibini koordine eder.",
        bolumler: [
          { baslik: "Yapı ruhsatı adım adım", sirali: true,
            metin: ["Adımlar ve istenen belgeler belediyeye, parselin durumuna ve yapının türüne göre değişebilir; genel sıra şöyledir:"],
            liste: [
              "İmar durumu: belediyeden parselin imar durumu belgesi alınır. Ne kadar inşaat alanı yapılabileceğini, kat sayısını ve çekme mesafelerini bu belge belirler.",
              "Aplikasyon ve zemin etüdü: parselin sınırları arazide işaretlenir, zemin etüdü raporu hazırlanır.",
              "Mimari proje: planlar, kesitler, görünüşler ve vaziyet planı imar koşullarına uygun çizilir.",
              "Mühendislik projeleri: statik (betonarme), elektrik ve mekanik tesisat projeleri mimari projeye göre hazırlanır.",
              "Yapı denetim: yapı denetim kuruluşuyla sözleşme yapılır; inşaat boyunca beton, demir ve diğer aşamalar bu kuruluşun denetiminde ilerler.",
              "Ruhsat başvurusu: projeler ve belgeler belediyeye verilir; onaylanınca yapı ruhsatı düzenlenir ve inşaat başlar.",
              "İskân: inşaat bitince yapı kullanma izin belgesi (iskân) için başvurulur; elektrik, su ve doğalgaz aboneliklerinin kalıcı olması için bu belge gerekir."
            ] },
          { baslik: "Sakarya'da dikkat edilenler",
            metin: [
              "Sakarya deprem riski yüksek bir il; zemin etüdü ve statik proje bu yüzden ruhsatın en önemli parçalarıdır. Sapanca Gölü çevresinde içme suyu havzası koruma alanları nedeniyle ek kısıtlar olabilir; parselin hangi koşullara tabi olduğunu imar durumu belgesi gösterir."
            ] },
          { baslik: "Biz ne yapıyoruz?",
            metin: [
              "Mimari projeyi çizer, üç boyutlu görsellerle onayınızı alırız; zemin etüdü ve mühendislik projelerinin hazırlanmasını koordine eder, belediyedeki proje takibini yürütürüz.",
              "Anahtar teslim işlerde ruhsattan sonra şantiyeyi de biz yönetiriz. Karaman Villa'da olduğu gibi beton dökümleri yapı denetim ve laboratuvar kontrolleriyle ilerler; her aşamayı fotoğrafla paylaşırız."
            ] }
        ],
        sss: [
          { s: "Yapı ruhsatı için hangi belgeler gerekir?", c: "Genel olarak tapu, imar durumu, aplikasyon krokisi, zemin etüdü raporu, mimari, statik, elektrik ve mekanik projeler ile yapı denetim sözleşmesi istenir; belediyeye göre ek belge de istenebilir." },
          { s: "Ruhsat ne kadar sürer?", c: "Süre; belediyenin iş yüküne, projelerin onay sürecine ve eksik belge olup olmamasına bağlıdır. Projeleri baştan eksiksiz hazırlamak süreci kısaltan en önemli şeydir." },
          { s: "İskân nedir, neden gerekir?", c: "İskân, yani yapı kullanma izin belgesi, inşaatın ruhsata ve projeye uygun bittiğini gösterir. Kalıcı elektrik, su ve doğalgaz abonelikleri ve tapuda kat mülkiyeti işlemleri için gerekir." },
          { s: "Projeyi siz çizerseniz ruhsat işlerini de siz mi takip ediyorsunuz?", c: "Evet. Mimari projeyi çizer, diğer projelerin hazırlanmasını ve belediyedeki proje takibini koordine ederiz." }
        ],
        projeler: ["karaman-villa", "concept-12-bozaci", "kirkpinar-villa", "concept-life-12"],
        ilgili: ["mimari-proje", "anahtar-teslim-insaat", "sapanca-villa-yapimi"]
      }
    ],

    /* ---------- REHBER YAZILARI (8 Ara 2026, SEO yol haritası madde 13) ----------
       Her biri /rehber/<slug>/ adresinde ayrı sayfa olur (araclar/uret.js üretir); /rehber/ hepsini listeler.
       Alanlar hizmet sayfalarıyla aynı (baslik, seoBaslik, seoAciklama, kisa, tanim, kapak, ozet, bolumler, sss, projeler)
       ve ek olarak: yayin / guncelleme (YYYY-AA-GG), hizmetler (ilgili hizmet slug'ları; o hizmet sayfası da bu yazıya bağlanır),
       kaynaklar: { ad, url } (yazıdaki her bilginin dayandığı resmi metin ya da kurum sayfası), not: sayfanın sonundaki uyarı,
       projeBaslik: ilgili projeler bölümünün başlığı. rehberAciklama: /rehber/ sayfasının Google açıklaması.
       Kural: yalnız kaynağı belli, doğrulanmış bilgi; fiyat yok. Mevzuat değişirse yazı ve "guncelleme" tarihi birlikte güncellenir.
    */
    rehberGiris: "Arsa almadan, proje çizdirmeden ya da ruhsata başvurmadan önce sorulan soruları resmi kaynaklara dayanarak yanıtladığımız kısa yazılar.",
    rehberAciklama: "Sakarya ve Sapanca'da arsa, imar durumu, göl koruma alanları ve yapı ruhsatı üzerine resmi kaynaklara dayanan kısa rehber yazıları.",
    rehberler: [
      {
        slug: "sapanca-villa-imar",
        kisa: "Sapanca'da villa ve imar",
        tanim: "Arsa almadan önce imar durumu, göl koruma alanları, kıyı, zemin ve ruhsat.",
        baslik: "Sapanca'da villa yaptırırken imar: arsayı almadan önce neye bakılır?",
        seoBaslik: "Sapanca'da Villa İçin İmar: Göl Koruma Alanları ve Ruhsat",
        seoAciklama: "Sapanca'da villa arsası almadan önce: imar durumu belgesi, içme suyu havzası koruma alanları, Kıyı Kanunu, zemin etüdü ve ruhsat. Kaynaklı kısa rehber.",
        kapak: g("st-villa-06"),
        yayin: "2026-12-08",
        guncelleme: "2026-12-08",
        ozet: "Sapanca'da bir arsaya villa yapılıp yapılamayacağını, o parselin imar durumu belgesi ile göl çevresindeki koruma kuralları birlikte belirler. Sapanca Gölü Sakarya ve Kocaeli'ye su verdiği için göle yakın arsalarda yapılaşma İçme-Kullanma Suyu Havzalarının Korunmasına Dair Yönetmelik ile sınırlanır; göl kıyısında ayrıca Kıyı Kanunu uygulanır. Bu yazıda arsayı almadan ve projeye başlamadan önce hangi belgeye, hangi kuruma bakılacağını kaynaklarıyla topladık.",
        bolumler: [
          { baslik: "Önce parseli tanıyın: tapu ve ada/parsel",
            metin: [
              "Her şey ada ve parsel numarasıyla başlar. Parselin konumu, yüzölçümü ve tapudaki niteliği (arsa, tarla, bahçe gibi) Tapu ve Kadastro Genel Müdürlüğü'nün Parsel Sorgu uygulamasında görülebilir.",
              "Satış ilanındaki \"imarlı\" ya da \"villa imarlı\" ifadesi bir belge değildir. Arsada ne yapılabileceği ancak resmi belgeyle kesinleşir."
            ] },
          { baslik: "İmar durumu belgesi: arsada ne yapılabileceğini gösteren belge",
            metin: [
              "Bir parselin hangi plan kararına tabi olduğu ve yapı nizamı, kat adedi ya da yükseklik, emsal, çekme mesafeleri gibi yapılaşma koşulları imar durumu belgesinde yazar. Sapanca'daki bir parsel için bu belge, ada ve parsel numarasıyla Sapanca Belediyesi'ne başvurularak alınır.",
              "Sakarya büyükşehir olduğu için planlar kademelidir: nazım imar planlarını Sakarya Büyükşehir Belediyesi yapar ve onaylar, uygulama imar planlarını ilçe belediyesi hazırlar (5216 sayılı Büyükşehir Belediyesi Kanunu, madde 7). İmar durumu belgesi bu planların o parsele düşen hükmünü gösterir.",
              "İmar planı dışında kalan alanlarda yapılaşma Plansız Alanlar İmar Yönetmeliği'ne göre değerlendirilir."
            ] },
          { baslik: "Göl ve içme suyu havzası: koruma alanları",
            metin: [
              "Sapanca Gölü Sakarya ve Kocaeli'nin su kaynağıdır; göl çevresindeki arsalar bu yüzden İçme-Kullanma Suyu Havzalarının Korunmasına Dair Yönetmelik'in koruma alanı kurallarına bağlıdır.",
              "Yönetmeliğin 28 Ekim 2017'de Resmî Gazete'de yayımlanan metnine göre göllerin çevresinde dört koruma alanı vardır:"
            ],
            liste: [
              "Mutlak koruma alanı: maksimum su seviyesinden itibaren yatayda 300 metre. Burada içme suyu ve kanalizasyon için zorunlu teknik tesisler dışında yeni yapı yapılamaz (madde 9).",
              "Kısa mesafeli koruma alanı: mutlak koruma alanının sınırından itibaren 700 metre (madde 10).",
              "Orta mesafeli koruma alanı: kısa mesafeli alanın sınırından itibaren 1000 metre (madde 11).",
              "Uzun mesafeli koruma alanı: bunların dışında kalan havzanın tamamı (madde 12)."
            ] },
          { baslik: "Koruma alanında imar planı ne anlama gelir?",
            metin: [
              "Kısa mesafeli koruma alanında, belediye ve mücavir alan sınırları içinde yönetmeliğin yürürlüğe girdiği tarihte yürürlükte olan imar planları geçerlidir; ancak bu planların gelişme alanındaki yapılaşmamış kısımlarının iptaline yönelik revizyon yapılacağı da yazılıdır (madde 10). Orta mesafeli alanda bu planlar aynen geçerlidir (madde 11). İki alanda da havza koruma planı hazırlanıncaya kadar yoğunluğu ya da kirliliği artıran imar değişikliği yapılamaz.",
              "Yönetmelikte sonradan değişiklikler yapıldı. Sapanca Gölü için havzaya özel koruma esaslarını belirleme çalışması da Su Yönetimi Genel Müdürlüğü koordinasyonunda İSU ve SASKİ ile yürütüldü. Bu yüzden göle yakın bir arsada, parselin hangi koruma alanında kaldığını ve orada neye izin verildiğini güncel metinden ve SASKİ'den teyit etmek gerekir."
            ] },
          { baslik: "Göl kıyısı: Kıyı Kanunu",
            metin: [
              "Sapanca Gölü doğal bir göldür ve kıyısı 3621 sayılı Kıyı Kanunu kapsamındadır. Kanuna göre kıyılar Devletin hüküm ve tasarrufu altındadır, herkesin eşit ve serbest yararlanmasına açıktır ve kanunda sayılan istisnalar dışında kıyıda yapı yapılamaz.",
              "Kıyı kenar çizgisinden itibaren kara yönünde en az 100 metrelik alan sahil şerididir; burada da yapılaşma kısıtlıdır. Kıyıya yakın bir arsada kıyı kenar çizgisinin nereden geçtiğini belediyeden öğrenin."
            ] },
          { baslik: "Tarla, bahçe ve orman",
            metin: [
              "Tapuda niteliği tarla ya da bahçe olan, imar planı dışındaki bir parselde ifraz ve yapılaşma Plansız Alanlar İmar Yönetmeliği ile 5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu'na göre değerlendirilir. Orman sınırına giren ya da ormana bitişik parsellerde orman mevzuatı da ayrıca uygulanır.",
              "Böyle bir arsada villa yapılabileceğini resmi belgeyle görmeden karar vermemek gerekir."
            ] },
          { baslik: "Zemin ve deprem",
            metin: [
              "Türkiye Bina Deprem Yönetmeliği'ne göre bina projesi, zemin ve temel araştırmasının verileriyle hazırlanır; temel çözümü bu rapora göre belirlenir. Bu yüzden zemin etüdünü mimari proje başlamadan yaptırmak gerekir.",
              "Parselin deprem tehlikesi, AFAD'ın Türkiye Deprem Tehlike Haritaları uygulamasından koordinatla sorgulanabilir."
            ] },
          { baslik: "Ruhsata giden yol",
            metin: [
              "3194 sayılı İmar Kanunu'na göre belediye ve mücavir alan sınırları içinde yapılacak yapılar için belediyeden yapı ruhsatı alınması zorunludur. Ruhsatlı yapı, 4708 sayılı Yapı Denetimi Hakkında Kanun'a göre bir yapı denetim kuruluşunun denetiminde yapılır. Sapanca'da bir villa için sıra genellikle şöyledir:"
            ],
            liste: [
              "Tapu ve parsel bilgisi (TKGM Parsel Sorgu).",
              "Sapanca Belediyesi'nden imar durumu belgesi.",
              "Göle yakın parselde koruma alanı ve kıyı kenar çizgisinin teyidi (SASKİ ve belediye).",
              "Zemin etüdü ve mimari ön proje.",
              "Statik, mekanik ve elektrik projeleri; yapı ruhsatı başvurusu.",
              "Yapı denetim kuruluşu ile inşaat; bitince yapı kullanma izin belgesi (iskân)."
            ],
            sirali: true }
        ],
        sss: [
          { s: "Sapanca'da göl kenarına villa yapılabilir mi?", c: "Göl kıyısında Kıyı Kanunu gereği, kanundaki istisnalar dışında yapı yapılamaz. İçme-Kullanma Suyu Havzalarının Korunmasına Dair Yönetmelik'in 2017 metnine göre maksimum su seviyesinden itibaren 300 metrelik mutlak koruma alanında da zorunlu teknik tesisler dışında yeni yapıya izin verilmez. Daha geride kalan arsalarda ne yapılabileceğini o parselin imar durumu belgesi gösterir." },
          { s: "İlanda \"villa imarlı\" yazıyorsa yeterli mi?", c: "Hayır. İlandaki ifade bir belge değildir. Yapılaşma koşulları belediyeden alınan imar durumu belgesinde yazar; göle yakın parsellerde koruma alanı ayrıca teyit edilmelidir." },
          { s: "İmar durumu belgesini nereden alırım?", c: "Sapanca'daki bir parsel için ada ve parsel numarasıyla Sapanca Belediyesi'ne başvurulur. Nazım imar planları Sakarya Büyükşehir Belediyesi'nindir; belge bu planların parsele düşen hükmünü gösterir." },
          { s: "Zemin etüdü ne zaman yaptırılmalı?", c: "Mimari proje başlamadan. Türkiye Bina Deprem Yönetmeliği'ne göre bina projesi zemin ve temel araştırmasının verileriyle hazırlanır ve temel çözümü bu rapora göre belirlenir." },
          { s: "Concept Mimarlık bu süreçte ne yapıyor?", c: "Arsanın imar durumunu ve koruma koşullarını birlikte okuyor, mimari projeyi bu koşullara göre hazırlıyor ve ruhsat sürecini takip ediyoruz. Sapanca'daki projelerimizi bu sayfanın altında görebilirsiniz." }
        ],
        kaynaklar: [
          { ad: "İçme-Kullanma Suyu Havzalarının Korunmasına Dair Yönetmelik (Resmî Gazete, 28.10.2017, sayı 30224)", url: "https://www.resmigazete.gov.tr/eskiler/2017/10/20171028-8.htm" },
          { ad: "3621 sayılı Kıyı Kanunu", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3621&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "3194 sayılı İmar Kanunu", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3194&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "5216 sayılı Büyükşehir Belediyesi Kanunu", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5216&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "4708 sayılı Yapı Denetimi Hakkında Kanun", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4708&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5403&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "İSU — Sapanca Gölü havza koruma eylem planı ve özel hüküm belirleme projesi", url: "https://isu.gov.tr/content/sapanca-golu-eylem-plani-son-asamaya-geldi" },
          { ad: "Tapu ve Kadastro Genel Müdürlüğü — Parsel Sorgu", url: "https://parselsorgu.tkgm.gov.tr/" },
          { ad: "AFAD — Türkiye Deprem Tehlike Haritaları", url: "https://tdth.afad.gov.tr/" },
          { ad: "Türkiye Bina Deprem Yönetmeliği (Resmî Gazete, 18.03.2018, sayı 30364 mükerrer)", url: "" }
        ],
        not: "Bu yazı genel bilgi içindir, hukuki görüş değildir. Mevzuat değişebilir; bir parsel için kesin bilgi imar durumu belgesinden ve ilgili kurumlardan alınır. Yazıyı 8 Aralık 2026'da yukarıdaki kaynaklara göre hazırladık.",
        hizmetler: ["sapanca-villa-yapimi", "ruhsat-ve-proje-takibi", "mimari-proje"],
        projeBaslik: "Sapanca'daki projelerimiz",
        projeler: ["kirkpinar-villa", "st-villa", "sapanca-aqua-hotel", "mt-tanta-is-merkezi", "alacati-gibi-sapanca", "dag-evi"]
      },
      {
        slug: "yapi-ruhsati-ve-iskan",
        kisa: "Yapı ruhsatı ve iskân",
        tanim: "İmar durumundan projelere, ruhsat başvurusundan yapı kullanma iznine adımlar ve süreler.",
        baslik: "Yapı ruhsatı nasıl alınır? İmar durumundan iskâna adım adım",
        seoBaslik: "Yapı Ruhsatı Nasıl Alınır? Belgeler, Süreler ve İskân",
        seoAciklama: "Sakarya'da ev ya da villa için yapı ruhsatı: imar durumu, gereken projeler, 30 günlük ruhsat süresi, 2 ve 5 yıl kuralı, iskân. Yönetmeliğe dayanan rehber.",
        kapak: g("karaman-11"),
        yayin: "2026-12-09",
        guncelleme: "2026-12-09",
        ozet: "İmar planı olan bir yerde, kanun ve yönetmeliğin saydığı istisnalar dışında yapı ruhsatı alınmadan hiçbir yapının inşasına başlanamaz. Ruhsat; parselin imar durumu belgesi ve diğer belgeleri alındıktan, mimari, statik ve tesisat projeleri hazırlandıktan sonra belediyeye başvurularak alınır. Planlı Alanlar İmar Yönetmeliği'ne göre eksiksiz bir başvuruda ruhsat en geç 30 gün içinde verilir; inşaata 2 yıl içinde başlanmalı, yapı 5 yıllık ruhsat süresi içinde bitirilmeli ve bitince yapı kullanma izni (iskân) alınmalıdır. Aşağıda her adımı yönetmeliğin ilgili maddesiyle yazdık.",
        bolumler: [
          { baslik: "Ruhsat neden şart, hangi yönetmelik geçerli?",
            metin: [
              "Planlı Alanlar İmar Yönetmeliği'ne göre kanun ve yönetmelikle getirilen istisnalar dışında yapı ruhsatı alınmaksızın hiçbir yapının inşasına başlanamaz (madde 54). Bu yönetmelik uygulama imar planı bulunan alanları kapsar (madde 2).",
              "Büyükşehir ve il belediyeleri kendi imar yönetmeliklerini hazırlayabilir; ancak yönetmeliğin projeler, yapı ruhsatı, yapı kullanma izni ve fenni mesuliyetle ilgili bölümleri planlarla ya da belediye yönetmelikleriyle değiştirilemez (madde 69). Bu yazıdaki adımlar bu bölümlerden gelir; Serdivan'da, Adapazarı'nda ya da Sapanca'da imar planı içindeki bir arsa için de aynıdır.",
              "İmar planı bulunmayan yerlerde Plansız Alanlar İmar Yönetmeliği uygulanır. Göl çevresi gibi koruma alanlarındaki ek kuralları Sapanca imar rehberimizde ayrıca anlattık."
            ] },
          { baslik: "1. Parselin belgeleri: imar durumu ve kot tutanakları",
            metin: [
              "İlk adım, arsanın belgelerini almaktır. Yapı sahibi ya da vekili; imar durum belgesi, yol kotu tutanağı, kanal kotu tutanağı ve onaylı jeolojik ve jeoteknik etüt raporunun parsele ilişkin bölümü için dilekçesine aplikasyon krokisini ve tapu kaydını ekleyerek belediyeye başvurur (madde 55).",
              "Yönetmelik bu belgeler için süre de koyar: imar durum belgesi, etüt raporu örneği ve yol kotu tutanağı en geç iki iş günü, kanal kotu tutanağı en geç beş iş günü içinde verilir. Verilemezse gerekçesi aynı süre içinde yazılı bildirilir (madde 55). Tapu bilgisine belediye TAKBİS üzerinden erişebiliyorsa ayrıca tapu kaydı istenmez; başvuruda parsel bilgilerini yazmak yeterlidir."
            ] },
          { baslik: "2. Projeler: kim hazırlar, neler var?",
            metin: [
              "Projeler imar durumuna, plana ve yönetmeliğe uygun hazırlanır (madde 57). Temel projeler şunlardır:"
            ],
            liste: [
              "Mimari proje: mimarlar hazırlar. Vaziyet planı, bütün kat planları, çatı planı, en az iki kesit, görünüşler, metrekare cetveli, toprak kazı hesabı ve otopark, sığınak ve ağaç hesaplarını içerir.",
              "Zemin ve temel etüdü raporu ile statik proje: statik projeyi inşaat mühendisleri, mimari projeye ve zemin etüdüne uygun olarak hazırlar.",
              "Mekanik tesisat projesi (makine mühendisleri) ve elektrik tesisat projesi (elektrik ya da elektronik alanındaki mühendisler).",
              "Yapı aplikasyon projesi: binanın arsaya yerleşimini ülke koordinat sistemine göre gösterir; harita mühendisleri hazırlar.",
              "Mimari projeye ayrıca asansör avan projesi, ısı ve su yalıtımı ile gürültüye karşı korunma proje ya da raporları eklenir. Belediye yapıya göre peyzaj projesi isteyebilir; peyzaj projesi ruhsat onayından sonra bir ay içinde de sunulabilir."
            ] },
          { baslik: "3. Başvuru ve inceleme: 15 gün, 30 gün",
            metin: [
              "Projeler basılı olarak beş takım halinde ve ayrıca elektronik ortamda belediyeye verilir. 4708 sayılı Yapı Denetimi Hakkında Kanun'a tabi yapılarda, yapı denetim kuruluşunun denetçi mimar ve mühendislerinin projeleri inceleyip uygun görüş vermiş olması zorunludur (madde 57).",
              "Belediye projeleri başvurudan itibaren en geç on beş gün içinde inceler. Eksik ya da yanlış yoksa yapı ruhsatı başvuru tarihinden itibaren en geç otuz gün içinde verilir. Eksik varsa projeler, bütün eksikler gerekçeleriyle yazılı olarak belirtilip bu süre içinde geri verilir; eksikler tamamlanınca ruhsat en geç on beş gün içinde düzenlenir (madde 57).",
              "Parselin bütün maliklerinin muvafakati olmadan ruhsat düzenlenmez; parselde ruhsatsız bir yapı varsa, yapı kayıt belgesi olan yapılar dışında, o yapı ruhsata bağlanmadan ya da yıkılmadan yeni ruhsat verilmez (madde 55)."
            ] },
          { baslik: "4. Ruhsattan sonra: 2 yıl ve 5 yıl kuralı",
            metin: [
              "Ruhsat tarihinden itibaren 2 yıl içinde inşaata başlanmazsa ya da yapı 5 yıllık ruhsat süresi içinde bitirilmez ve süresi içinde ruhsat yenilenmezse yapı ruhsatsız sayılır (madde 54).",
              "Ruhsat süresi içinde başvurulursa ruhsat, ilk ruhsat tarihindeki plan ve mevzuata göre beş yıl uzatılarak yenilenir; süre uzatımı en çok iki kez yapılabilir (madde 54)."
            ] },
          { baslik: "5. İnşaat sırasında denetim",
            metin: [
              "Fenni mesuller şu aşamalarda yapı yerinde bulunur ve yaptıkları kontrolü yapı denetim defterine işler: aplikasyon; hafriyat ve zemin hazırlığı; temelin tamamlanması ve temel vizesi; temel ve çatı dahil her katın kalıp, demir ve beton dökümü; su ve ısı yalıtımı vizesi; malzemenin standartlara uygunluğu; tesisat, elektrik ve kanalizasyon vizeleri (madde 68). Yapı denetimine tabi yapılarda bu denetimi yapı denetim kuruluşu yürütür.",
              "Kanal kotu tutanağı ruhsat sırasında henüz yoksa, temel üstü vizesinde belediyeye verilmesi gerekir (madde 55)."
            ] },
          { baslik: "6. Yapı kullanma izni (iskân)",
            metin: [
              "Yapı bitince, kullanılabilmesi için ruhsatı veren belediyeden yapı kullanma izni alınır. Başvuruya fenni mesullerin ya da yapı denetim kuruluşunun yapının projeye, fen ve sağlık kurallarına uygun yapıldığını gösteren raporu, enerji kimlik belgesi ve yapının fotoğrafları eklenir (madde 64).",
              "Yapı mevzuata uygunsa yapı kullanma izin belgesi 30 gün içinde düzenlenir; değilse eksiklerin giderilmesi istenir. İzin, 5 yıllık ruhsat süresi içinde alınmalıdır. Kullanma izni alınmayan yapılar elektrik, su, kanalizasyon, haberleşme ve benzeri hizmetlerden yararlanamaz (madde 64)."
            ] },
          { baslik: "Ruhsat gerekmeyen işler",
            metin: [
              "Her iş ruhsat gerektirmez. Basit tamir ve tadiller; balkonlardaki açılır kapanır cam paneller; korkuluk, pergola, çardak ve kameriye yapımı; bölme duvar, bahçe duvarı, duvar kaplaması, baca, saçak ve çatı gibi elemanların tamiri ve pencere değişimi ruhsata tabi değildir (madde 59).",
              "Taşıyıcı sistemi etkilemeyen ısı yalıtımı ya da binanın kendi ihtiyacı için güneş enerjisi sistemi gibi bazı işler de ruhsat istemez; ancak bunlar için uygulama projesi ve fenni mesuliyet taahhüdüyle belediyeden izin alınması gerekir (madde 59)."
            ] }
        ],
        sss: [
          { s: "Yapı ruhsatı ne kadar sürede çıkar?", c: "Planlı Alanlar İmar Yönetmeliği'ne göre belediye projeleri en geç 15 günde inceler; eksik yoksa ruhsat başvurudan itibaren en geç 30 gün içinde verilir. Projeleri hazırlamak için gereken süre buna dahil değildir." },
          { s: "Yapı ruhsatı ne kadar süre geçerli?", c: "İnşaata ruhsat tarihinden itibaren 2 yıl içinde başlanmalı, yapı 5 yıllık ruhsat süresi içinde tamamlanmalıdır. Süresi içinde başvurulursa ruhsat 5 yıl uzatılabilir; uzatma en çok iki kez yapılır." },
          { s: "Bahçeye pergola ya da çardak yapmak için ruhsat gerekir mi?", c: "Hayır. Pergola, çardak, kameriye, korkuluk ve bahçe duvarı yapımı ile basit tamir ve tadiller yönetmeliğe göre ruhsata tabi değildir (madde 59). Bulunduğunuz yerin plan notlarında ayrıca bir kural olup olmadığını belediyeden sorabilirsiniz." },
          { s: "İskân almadan evde oturulabilir mi?", c: "Yönetmeliğe göre kullanma izni alınmayan yapılar elektrik, su, kanalizasyon ve haberleşme gibi hizmetlerden yararlanamaz. İskân, yani yapı kullanma izni, 5 yıllık ruhsat süresi içinde alınmalıdır." },
          { s: "Ruhsat başvurusunu kim yapar?", c: "Başvuruyu yapı sahibi ya da vekili yapar. Projeleri mimar ve mühendisler hazırlar; yapı denetimine tabi yapılarda yapı denetim kuruluşunun uygun görüşü gerekir. Concept Mimarlık olarak mimari projeyi çiziyor, diğer projeleri ve belediyedeki takibi koordine ediyoruz." }
        ],
        kaynaklar: [
          { ad: "Planlı Alanlar İmar Yönetmeliği (Resmî Gazete, 03.07.2017, sayı 30113; 1 Temmuz 2026'ya kadarki değişikliklerle), madde 2, 54, 55, 57, 59, 64, 68, 69", url: "" },
          { ad: "3194 sayılı İmar Kanunu", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3194&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "4708 sayılı Yapı Denetimi Hakkında Kanun", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4708&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "Binalarda Enerji Performansı Yönetmeliği (Resmî Gazete, 05.12.2008, sayı 27075)", url: "" },
          { ad: "Türkiye Bina Deprem Yönetmeliği (Resmî Gazete, 18.03.2018, sayı 30364 mükerrer)", url: "" },
          { ad: "Tapu ve Kadastro Genel Müdürlüğü — Parsel Sorgu", url: "https://parselsorgu.tkgm.gov.tr/" }
        ],
        not: "Bu yazı genel bilgi içindir, hukuki görüş değildir. Belediyeler yapının özelliğine göre ek proje ya da belge isteyebilir; harç ve ücretler için ilgili belediyeye başvurun. Yazıyı 9 Aralık 2026'da, Planlı Alanlar İmar Yönetmeliği'nin 1 Temmuz 2026'ya kadarki değişikliklerle birlikte metnine göre hazırladık.",
        hizmetler: ["ruhsat-ve-proje-takibi", "mimari-proje", "anahtar-teslim-insaat"],
        projeBaslik: "Biten ve devam eden projelerimizden",
        projeler: ["karaman-villa", "kirkpinar-villa", "ks-villa", "concept-15", "concept-12-bozaci", "concept-life-12"]
      },
      {
        slug: "imar-durumu-nasil-okunur",
        kisa: "İmar durumu nasıl okunur?",
        tanim: "TAKS, emsal (KAKS), bahçe mesafeleri, yapı nizamı, kat adedi ve bina yüksekliği: belgedeki rakamlar ne anlama gelir?",
        baslik: "İmar durumu belgesi nasıl okunur? TAKS, emsal, çekme mesafesi ve kat yüksekliği",
        seoBaslik: "İmar Durumu Nasıl Okunur? TAKS, Emsal ve Çekme Mesafesi",
        seoAciklama: "Arsa almadan önce imar durumundaki TAKS, emsal (KAKS), bahçe mesafeleri, kat adedi ve bina yüksekliğini okuyun. Yönetmeliğe dayanan, örnek hesaplı rehber.",
        kapak: g("ns-villa-04"),
        yayin: "2026-12-11",
        guncelleme: "2026-12-11",
        ozet: "İmar durumu belgesi, bir parsele hangi kullanımda, ne büyüklükte ve kaç katlı yapı yapılabileceğini gösterir. Okurken en önemli rakamlar taban alanı kat sayısı (TAKS), katlar alanı kat sayısı (KAKS, emsal), bahçe yani çekme mesafeleri, yapı nizamı ve kat adedi ya da bina yüksekliğidir. Bu değerler önce imar planından gelir; plan bir şey söylemiyorsa Planlı Alanlar İmar Yönetmeliği uygulanır: ön bahçe en az 5, yan ve arka bahçe en az 3 metredir; ayrık ve blok nizamda TAKS %40'ı geçemez.",
        bolumler: [
          { baslik: "İmar durumu belgesi nedir, nereden alınır?",
            metin: [
              "İmar durum belgesi, parselin imar planındaki kullanım kararını (konut, ticaret gibi) ve yapılaşma koşullarını gösteren belgedir. Parselin bağlı olduğu belediyeden alınır: yapı sahibi ya da vekili dilekçesine aplikasyon krokisini ekleyerek başvurur, belge en geç iki iş günü içinde verilir (madde 55). Belgenin ruhsat sürecindeki yerini yapı ruhsatı rehberimizde anlattık.",
              "Belgedeki rakamlar önce uygulama imar planından ve plan notlarından gelir. Yönetmelikteki değerlerin çoğu \"planda aksine bir hüküm yoksa\" uygulanır; bu yüzden aynı mahalledeki iki parselin koşulları farklı olabilir. Büyükşehir ve il belediyeleri kendi imar yönetmeliklerini de çıkarabilir (madde 69). İmar planı olmayan yerlerde Plansız Alanlar İmar Yönetmeliği geçerlidir (madde 2)."
            ] },
          { baslik: "TAKS: binanın zemine oturduğu alan",
            metin: [
              "Taban alanı, bahçedeki eklenti ve müştemilat dâhil yapıların zemin üzerinde kalan kısmının parseldeki izdüşümüdür. TAKS (taban alanı kat sayısı) bu alanın imar parseli alanına oranıdır (madde 4). Hesap net imar parseli alanı üzerinden yapılır (madde 5).",
              "Örnek: 1.000 m² parselde TAKS 0,25 ise bina zemine en çok 250 m² oturabilir. Arazi eğimliyse zemin üstünde kalan bodrum katların izdüşümü de zemin katla birlikte TAKS'a sayılır (madde 4).",
              "Planda TAKS açıkça belirlenmemişse ayrık ya da blok nizamda TAKS %40'ı geçemez (madde 5; 1 Temmuz 2026 değişikliği). Planda taban alanı belirlenmemişse TAKS'a ve bahçe mesafelerine göre bulunan taban alanlarından küçük olanı uygulanır (madde 20).",
              "Ana yapıyla bütünleşik olmayan ve bahçe alanının %20'sini geçmeyen kameriye, pergola, sundurma, süs havuzu ve açık havuzlar; bahçe ve istinat duvarları, açık otoparklar ve giriş saçakları taban alanına dâhil edilmez (madde 20)."
            ] },
          { baslik: "KAKS (emsal): toplam inşaat hakkı",
            metin: [
              "KAKS ya da emsal, yapının bütün kat alanları toplamının imar parseli alanına oranıdır (madde 4). Katlar alanına bodrum kat, asma kat, çatı arası piyesi ile açık ve kapalı çıkmalar dâhil, kullanılabilen bütün katlar girer (madde 21).",
              "Örnek: 1.000 m² parselde emsal 0,50 ise bütün katların toplamı en çok 500 m² olabilir. Planda emsal verilmemişse katlar alanı, TAKS ile kat adedinin çarpılmasıyla bulunur (madde 21): TAKS 0,25 ve 2 kat için bu oran 0,50 olur.",
              "Bazı alanlar emsale sayılmaz: otopark alanları, bina için gerekli asgari sığınak, ısıtma ve tesisat alanları ile bağımsız bölüm net alanının %20'sini geçmemek koşuluyla açık çıkma şartını taşıyan balkonlar ve merdiven evi bunlardandır (madde 22).",
              "Ancak yönetmeliğin ayrıca saydığı istisnalar dışında, emsal harici alanların toplamı emsale esas alanın %30'unu aşamaz (madde 5). Bu yüzden bir evin toplam inşaat alanı emsal alanından büyük çıkabilir; bir projede ya da ilanda hangi metrekarenin söylendiğine dikkat edin."
            ] },
          { baslik: "Bahçe (çekme) mesafeleri ve yapı nizamı",
            metin: [
              "Yapı yaklaşma mesafesi, binanın yola ve komşu parsellere en fazla yaklaşabileceği mesafedir; planda, planda yoksa yönetmelikte belirlenir (madde 4). Planda aksine bir hüküm yoksa ön bahçe ile yol kenarına ve kamusal alanlara komşu bahçe mesafeleri en az 5 metre, yan ve arka bahçe mesafeleri en az 3 metredir (madde 23).",
              "Yola cephesi olan bütün bahçeler ön bahçe sayılır (madde 4). Bu yüzden iki yola bakan bir köşe parselde, planda aksi yoksa iki yol tarafında da 5 metrelik mesafe bırakılır.",
              "Zemin üstündeki bodrumlar dâhil dörtten fazla katlı binalarda yan ve arka bahçe mesafesi, 4 katın üzerindeki her kat için 0,50 metre artar (madde 23). İki ya da üç katlı bir villada bu artış uygulanmaz.",
              "Yapı nizamı da belgede yazar: ayrık nizamda bina hiçbir yanından komşu binaya bitişmez; bitişik nizamda bir ya da daha fazla komşu binaya bitişir; blok nizamda ölçüleri belirlenmiş bir kitle yapılır, bir yanı bitişik diğer yanı ayrık ikiz evler de blok nizam sayılır (madde 4).",
              "Bahçe mesafeleri içinde kapalı mekân oluşturmayan, katlı olmayan kameriye, pergola, süs havuzu, çocuk bahçesi ve oyun ya da spor amaçlı bahçe düzenlemeleri yapılabilir. Yan ve arka bahçelerde, zeminin altında kalmak ve parsel sınırını aşmamak koşuluyla su deposu, otopark ve zorunlu sığınak yapılabilir (madde 23)."
            ] },
          { baslik: "Kat adedi, bina yüksekliği ve kot",
            metin: [
              "Bina yüksekliği, binanın kot aldığı noktadan saçak seviyesine kadar olan yüksekliktir (madde 4); plan notlarında çoğu zaman \"Hmax\" ya da \"Yençok\" diye yazılır. Planda bina yüksekliği ya da kat adedi verilir; belgede hangisinin yazdığına bakın.",
              "Kot, yüksekliğin ölçülmeye başladığı noktadır. Planda aksi yoksa yoldan kotlandırma esastır (madde 10): kot, parselin kot aldığı yol cephesinde bina köşeleri hizasındaki en yüksek tretuvar seviyesinden verilir; tretuvar seviyesi, kırmızı kota göre belirlenen yol seviyesinin 0,18 metre üstü kabul edilir (madde 11). Kırmızı kot, planda gösterilen yolun kullanıma hazır kotudur ve kat adedi bu kota göre belirlenir (madde 4).",
              "Eğimli arsalarda kot ve tesviye ayrıca kurallara bağlıdır (madde 12–18). Bu yüzden belediyeden yol kotu tutanağını da alın; binanın yoldan ve bahçeden görünen yüksekliği bu kurallara göre hesaplanır.",
              "Kat yükseklikleri, planda daha fazlası belirlenmemişse döşemeden döşemeye en fazla konut bölgelerinde 3,60 metre, bodrum hariç 3 katı geçmeyen binalarda 4,00 metredir (madde 28).",
              "Planın izin verdiğinden daha az katlı bina yapılabilir. Ancak sonradan kat eklemek istenirse temel, statik, yangın ve enerji çözümlerinin baştan planın izin verdiği en yüksek duruma göre yapılmış olması gerekir; bu yüzden ileride kat eklemeyi düşünüyorsanız bunu projeye başlarken söyleyin (madde 25)."
            ] },
          { baslik: "Örnek: 600 m²'lik bir villa arsasını okumak",
            metin: [
              "Varsayalım belediyeden aldığınız belgede şunlar yazıyor: konut alanı, ayrık nizam, 2 kat, TAKS 0,25, KAKS 0,50, ön bahçe 5 metre, yan ve arka bahçe 3 metre. Bu rakamlar yalnızca örnektir; kendi parselinizinkiler farklı olabilir."
            ],
            liste: [
              "Zemine oturan alan: 600 × 0,25 = en çok 150 m².",
              "Bütün katların toplamı (emsal alanı): 600 × 0,50 = en çok 300 m²; yani iki katın her biri yaklaşık 150 m² olabilir.",
              "Bina, yola bakan sınırdan en az 5 metre, yan ve arka sınırlardan en az 3 metre içeride kalır. Dar ya da uzun bir parselde bu mesafeler 150 m²'yi sığdırmaya izin vermeyebilir; bina hem TAKS'a hem bahçe mesafelerine uymak zorunda olduğu için hangisi daha küçük alan bırakıyorsa o belirleyici olur.",
              "Emsal harici alanların toplamı, yönetmeliğin ayrıca saydığı istisnalar (bodrumdaki zorunlu otoparkın iki katı, asgari sığınak ve tesisat alanları gibi) dışında, 300 m²'nin %30'u olan 90 m²'yi geçemez.",
              "Planda aksi yoksa bodrum hariç 3 katı geçmeyen bu konutta kat yüksekliği döşemeden döşemeye en fazla 4,00 metre olabilir."
            ] },
          { baslik: "Arsa almadan önce belgede nelere bakmalı?",
            liste: [
              "Kullanım kararı: parsel konut, ticaret ya da başka bir kullanım için mi ayrılmış; bir kısmı yol, park gibi kamu kullanımına ayrılmış mı?",
              "Yapılaşma koşulları: TAKS, emsal, kat adedi ya da bina yüksekliği, yapı nizamı ve bahçe mesafeleri.",
              "Plan notları: belgede ya da ekinde yazan notlar, yönetmelikteki genel değerlerin yerine geçebilir.",
              "Kademe hattı: bir parsele birden fazla yapılaşma koşulu düşüyorsa sınırını plandaki kademe hattı gösterir (madde 4).",
              "Koruma alanları: Sapanca Gölü çevresi gibi içme suyu havzalarında ek kurallar vardır; bunları Sapanca imar rehberimizde anlattık.",
              "Tarih: planlar değişebilir; arsayı almadan ve proje çizdirmeden önce güncel tarihli belge isteyin."
            ] }
        ],
        sss: [
          { s: "TAKS ile KAKS (emsal) arasındaki fark nedir?", c: "TAKS, binanın zemine oturduğu alanın parsel alanına oranıdır; KAKS ya da emsal ise bütün katların toplam alanının parsel alanına oranıdır. 1.000 m² parselde TAKS 0,30 ve emsal 0,60 ise bina zemine en çok 300 m² oturur, bütün katların toplamı da en çok 600 m² olur." },
          { s: "İmar durumunda TAKS yazmıyorsa ne olur?", c: "Planlı Alanlar İmar Yönetmeliği'ne göre ayrık ya da blok nizamda, planda açıkça belirlenmemişse TAKS %40'ı geçemez. Emsal de verilmemişse katlar alanı TAKS ile kat adedinin çarpılmasıyla bulunur; taban alanı ayrıca bahçe mesafelerine sığmalıdır." },
          { s: "Çekme mesafesi kaç metre olmalı?", c: "Planda aksine bir hüküm yoksa ön bahçe ve yola komşu bahçeler en az 5 metre, yan ve arka bahçeler en az 3 metredir. Zemin üstündeki bodrumlar dâhil dörtten fazla katlı binalarda yan ve arka mesafe, 4 katın üzerindeki her kat için 0,50 metre artar." },
          { s: "Bodrum ve balkonlar emsale dâhil mi?", c: "Bodrum katlar katlar alanına dâhildir; ancak otopark, asgari sığınak ve tesisat alanları ile bağımsız bölüm net alanının %20'sini geçmeyen açık balkonlar ve merdiven evi emsale sayılmaz. Yönetmeliğin ayrıca saydığı istisnalar dışında emsal harici alanların toplamı emsale esas alanın %30'unu geçemez." },
          { s: "Bahçeye pergola ya da süs havuzu yapılabilir mi?", c: "Evet. Kapalı mekân oluşturmayan, katlı olmayan kameriye, pergola, süs havuzu, çocuk bahçesi ve oyun ya da spor amaçlı düzenlemeler bahçe mesafeleri içinde de yapılabilir. Ana yapıyla bütünleşik olmayan bu tür kullanımlar ile açık havuzlar, bahçe alanının %20'sini geçmeyen kısmıyla taban alanına sayılmaz." }
        ],
        kaynaklar: [
          { ad: "Planlı Alanlar İmar Yönetmeliği (Resmî Gazete, 03.07.2017, sayı 30113; 1 Temmuz 2026'ya kadarki değişikliklerle), madde 2, 4, 5, 10, 11, 12–18, 20, 21, 22, 23, 25, 28, 55, 69", url: "" },
          { ad: "3194 sayılı İmar Kanunu", url: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=3194&MevzuatTur=1&MevzuatTertip=5" },
          { ad: "Plansız Alanlar İmar Yönetmeliği", url: "" },
          { ad: "Tapu ve Kadastro Genel Müdürlüğü — Parsel Sorgu", url: "https://parselsorgu.tkgm.gov.tr/" }
        ],
        not: "Bu yazı genel bilgi içindir, hukuki görüş değildir. Rakamlı örnekler varsayımsaldır; parselinizin koşulları imar planına, plan notlarına ve belediyenin imar yönetmeliğine göre değişir, bunun için belediyeden güncel imar durum belgesi alın. Yazıyı 11 Aralık 2026'da, Planlı Alanlar İmar Yönetmeliği'nin 1 Temmuz 2026'ya kadarki değişikliklerle birlikte metnine göre hazırladık.",
        hizmetler: ["mimari-proje", "villa-projesi-ve-yapimi", "ruhsat-ve-proje-takibi"],
        projeBaslik: "Villa projelerimizden",
        projeler: ["ns-villa", "st-villa", "ks-villa", "ma-villa", "kirkpinar-villa", "karaman-villa"]
      }
    ],

    /* ---------- GÜNCEL ---------- */
    // link boş ("") bırakılırsa kart tıklanamaz olur.
    news: [
      { tag: "Şantiyeden", date: "Ekim 2026",  title: "ConcepT 15'te bahçe ve yürüyüş yolları tamam",            image: g("yerleske-03"),        link: "/projeler/concept-15/" },
      { tag: "Şantiyeden", date: "Ekim 2026",  title: "ConcepT 12 Neviye'de çatı kaplaması sürüyor; 2+1 daireler satışta", image: g("neviye-k1"), link: "/projeler/concept-12-neviye/" },
      { tag: "Villa",      date: "Şubat 2026", title: "Karaman Villa'da cephe ve havuz tamamlandı",                   image: g("sa-villa-02"),        link: "/projeler/karaman-villa/" },
      { tag: "Teslim",     date: "Eylül 2025", title: "ConcepT 12 Bozacı'da 3+1 daireler hemen teslim",                  image: g("concept-12-teslim-01"), link: "/projeler/concept-12-bozaci/" }
    ],

    /* ---------- HAKKIMIZDA SAYFASI ---------- */
    studio: {
      headline: "Mimari projeyi, inşaatı ve iç mekânı tek elden yürüten bir mimarlık ve inşaat firmasıyız.",
      image: g("ofis-b-01"),
      text: [
        "Concept Mimarlık İnşaat, Mimar Muhammet Sefa Topçu'nun yürüttüğü, Sakarya Serdivan merkezli bir mimarlık ve inşaat firmasıdır. “Kalem ucunda sanat” sözüyle çalışırız: yapıyı önce çizer, sonra kendi ekibimizle inşa ederiz.",
        "Sapanca, Serdivan, Akyazı, Arifiye, Erenler ve Kocaeli'de villalar, konut siteleri, iş merkezleri, mağazalar ve otel iç mekânları tasarladık ve uyguladık. ConcepT 12 ve ConcepT 15 gibi kendi konut projelerimizi de aynı özenle üretiyoruz.",
        "Şantiyede ne yapıldığını saklamayız. Temel demirinden cephe kaplamasına kadar her aşamayı fotoğraf ve videoyla paylaşırız; işveren, evinin hangi gün hangi aşamada olduğunu bilir."
      ],
      // Ofisten fotoğraflar (Sefa Bey, 22–23 Eki 2026); sayfada metnin altında galeri olarak görünür.
      gallery: [
        genis("ofis-b-02"),
        yatay("ofis-b-03"),
        dikey("ofis-b-04"),
        yatay("ofis-b-05"),
        dikey("ofis-b-06"),
        dikey("ofis-b-07"),
        dikey("ofis-b-08"),
        dikey("ofis-b-09"),
        dikey("ofis-b-10")
      ],
      stats: [
        { value: "2017", label: "İlk projeler" },
        { value: "120+", label: "Proje ve uygulama" },
        { value: "3",    label: "ConcepT konut projesi" },
        { value: "31 B", label: "Instagram takipçisi" }
      ],
      // Firma hakkında sık sorulanlar (7 Ara 2026): sayfada görünür, ayrıca yapısal veri (FAQPage) olarak üretilir.
      // Yapay zekâ aramaları firmayı bu kısa, kendi başına anlaşılır cevaplardan tanır. Yalnızca teyitli bilgi yazılır.
      sss: [
        { s: "Concept Mimarlık İnşaat nerede?", c: "Sakarya'nın Serdivan ilçesinde: Köprübaşı Mah. Aralık Cad. No: 27/B, Serdivan / Sakarya. Telefon ve WhatsApp: 0534 020 90 56." },
        { s: "Concept Mimarlık hangi hizmetleri veriyor?", c: "Mimari proje, üç boyutlu görselleştirme, inşaat ve taahhüt (anahtar teslim dahil), iç mekân tasarım ve uygulaması, cephe tasarımı ve uygulaması, tadilat ve ek yapılar." },
        { s: "Hangi bölgelerde çalışıyorsunuz?", c: "Ağırlıklı olarak Sakarya'da: Serdivan, Adapazarı, Sapanca, Arifiye, Akyazı, Erenler ve Hendek. Kocaeli'de de projelerimiz var." },
        { s: "Projelerin mimarı kim?", c: "Projelerimizi Mimar Muhammet Sefa Topçu yürütür." },
        { s: "Yalnızca proje mi çiziyorsunuz, inşaat da yapıyor musunuz?", c: "İkisini de yapıyoruz. Kırkpınar Villa, Karaman Villa ve ConcepT 12 Bozacı'da mimari projeyi çizip inşaatı da kendi ekibimizle tamamladık." },
        { s: "ConcepT 12, ConcepT 15 ve ConcepT Life 12 nedir?", c: "Tasarımını ve inşaatını kendimiz üstlendiğimiz konut projeleri. ConcepT 12 Bozacı ve ConcepT 15 Arifiye'de tamamlandı; ConcepT 12 Neviye ve ConcepT Life 12'nin yapımı sürüyor." }
      ]
    },

    /* ---------- EKİP ---------- */
    // image boş ("") bırakılırsa ad-soyadın baş harfleri gösterilir.
    team: [
      { name: "Muhammet Sefa Topçu", role: "Mimar", image: "" }
    ],

    /* ---------- OFİSLER ----------
       İlk iki ofisin saati açılış ekranının sağ altında görünür.
    */
    offices: [
      { city: "Sakarya", code: "SKR", timeZone: "Europe/Istanbul", address: "Köprübaşı Mah. Aralık Cad. No: 27/B, Serdivan / Sakarya", phone: "+90 534 020 90 56" }
    ],

    /* ---------- BÖLÜM BAŞLIKLARI ---------- */
    labels: {
      featured: "Öne Çıkan Projeler",
      showcaseLabel: "Seçilmiş işler",
      showcaseTitle: "Projeler",
      allProjects: "Tüm projeleri gör",
      services: "Hizmetler",
      servicesTitle: "Projeden anahtar teslimine.",
      news: "Güncel",
      newsTitle: "Şantiyeden ve satıştan",
      offices: "Ofisimiz",
      team: "Ekip",
      teamTitle: "Projelerin arkasındaki imza.",
      studio: "Hakkımızda",
      contact: "İletişim",
      view: "İNCELE",
      next: "SONRAKİ",
      nextProject: "Sonraki proje",
      more: "İncele"
    },

    /* ---------- İLETİŞİM ----------
       E-posta adresi bilinmediği için sitede e-posta yerine telefon ve
       WhatsApp bağlantısı gösterilir (js/main.js bu kopyada buna göre uyarlandı).
    */
    contact: {
      headline: "Arsanız ya da fikriniz hazırsa, gerisini birlikte çizelim.",
      email: "",
      phone: "+90 534 020 90 56",
      social: [
        { label: "Instagram", href: "https://www.instagram.com/conceptmimarlik_/" },
        { label: "Facebook",  href: "https://www.facebook.com/stsefatopcu/" },
        { label: "WhatsApp",  href: "https://wa.me/905340209056" },
        // Sefa Bey'in isteği (27 Eki 2026). Sahibinden'de mağaza yok, bireysel hesap (Muhammet Sefa Topçu, Ekim 2015);
        // bireysel hesabın herkese açık profil sayfası olmadığı için o günkü tek ilanına bağlandı. İlan değişince güncelleyin.
        { label: "Sahibinden", href: "https://www.sahibinden.com/ilan/emlak-konut-satilik-concept-12-neviye-ultra-lux-2-plus1-daire-1346277529/detay" }
      ]
    }
  };
})();

/* ---- AŞAMA AŞAMA GALERİ (1 Kas 2026): Sefa Bey 31 Eki "diğer projelerin de aşamalarını yükle" ----
   Kaynak: whatsapp/2026-10-19|20|22-sefa/. İnsan görünen, plan ve bulanık dolgulu kareler konmadı. */
(function () {
  var P = window.SITE.projects;
  function find(s) { for (var i = 0; i < P.length; i++) if (P[i].slug === s) return P[i]; }
  function g(a) { return "/images/" + a + ".jpg"; }
  function item(o, ilkYatay) { // o: {ad, yatay}
    if (o.yatay === null) return g(o.ad); // eskiden sitede olan: düzen otomatik
    if (!o.yatay) return { src: g(o.ad), wide: false };
    return ilkYatay ? { src: g(o.ad), wide: true } : { src: g(o.ad), land: true };
  }
  var PLAN = {"kokumer-villalari":{"ekle":{"3B Proje":[{"ad":"kokumer-w190265","yatay":true},{"ad":"kokumer-w190267","yatay":true},{"ad":"kokumer-w190268","yatay":true},{"ad":"kokumer-w190269","yatay":true},{"ad":"kokumer-w190272","yatay":true},{"ad":"kokumer-w190278","yatay":true}],"Kaba İnşaat ve İskele":[{"ad":"kokumer-w190255","yatay":false},{"ad":"kokumer-w190289","yatay":false},{"ad":"kokumer-w190291","yatay":true},{"ad":"kokumer-w190292","yatay":false}],"Taş ve Ahşap Kaplama":[{"ad":"kokumer-w190259","yatay":true}]}},"kirkpinar-villa":{"ekle":{"3B Proje":[{"ad":"kirkpinar-w190222","yatay":true},{"ad":"kirkpinar-w190224","yatay":true},{"ad":"kirkpinar-w190226","yatay":true},{"ad":"kirkpinar-w190227","yatay":true}],"Cephe ve İç İşler":[{"ad":"kirkpinar-w190200","yatay":false},{"ad":"kirkpinar-w190201","yatay":false},{"ad":"kirkpinar-w190205","yatay":false},{"ad":"kirkpinar-w190217","yatay":false},{"ad":"kirkpinar-w190218","yatay":false}],"Havuz":[{"ad":"kirkpinar-w190185","yatay":false},{"ad":"kirkpinar-w190187","yatay":false},{"ad":"kirkpinar-w190189","yatay":false},{"ad":"kirkpinar-w190190","yatay":false},{"ad":"kirkpinar-w190191","yatay":false},{"ad":"kirkpinar-w190193","yatay":false},{"ad":"kirkpinar-w190195","yatay":false},{"ad":"kirkpinar-w190197","yatay":false}],"Bitmiş Hâli":[{"ad":"kirkpinar-w190228","yatay":false},{"ad":"kirkpinar-w190229","yatay":false},{"ad":"kirkpinar-w190231","yatay":false},{"ad":"kirkpinar-w190232","yatay":false},{"ad":"kirkpinar-w190235","yatay":false},{"ad":"kirkpinar-w190237","yatay":false},{"ad":"kirkpinar-w190239","yatay":false},{"ad":"kirkpinar-w190243","yatay":false},{"ad":"kirkpinar-w190247","yatay":false},{"ad":"kirkpinar-w190248","yatay":false},{"ad":"kirkpinar-w190249","yatay":false}]}},"ma-villa":{"ekle":{"Cephe ve Taş Kaplama":[{"ad":"ma-villa-w190329","yatay":false}]}},"mt-tanta-is-merkezi":{"ekle":{"3B Proje ve İç Mekân":[{"ad":"mt-tanta-w190360","yatay":true},{"ad":"mt-tanta-w190361","yatay":true},{"ad":"mt-tanta-w190364","yatay":true}],"Temel ve Karkas":[{"ad":"mt-tanta-w190359","yatay":false}],"Duvar ve Cephe":[{"ad":"mt-tanta-w190372","yatay":false},{"ad":"mt-tanta-w190375","yatay":false}],"Bitmiş Hâli":[{"ad":"mt-tanta-w190379","yatay":true}]}},"goynuklu-omer-usta":{"ekleGaleri":[{"ad":"goynuklu-w190110","yatay":false},{"ad":"goynuklu-w190111","yatay":false},{"ad":"goynuklu-w190112","yatay":true},{"ad":"goynuklu-w190113","yatay":true},{"ad":"goynuklu-w190116","yatay":true},{"ad":"goynuklu-w190120","yatay":false},{"ad":"goynuklu-w190122","yatay":false}]},"mahmudiye-koy-evi":{"asamalar":[["3B Proje",[{"ad":"mahmudiye-w190353","yatay":true}]],["Temel",[{"ad":"mahmudiye-w190354","yatay":true}]],["Bitmiş Hâli",[{"mevcut":true}]]]},"lapis-dagtepe":{"asamalar":[["3B Proje",[{"ad":"lapis-03","yatay":null},{"ad":"lapis-r-01","yatay":null},{"ad":"lapis-r-02","yatay":null},{"ad":"lapis-r-03","yatay":null},{"ad":"lapis-r-04","yatay":null},{"ad":"lapis-r-05","yatay":null},{"ad":"lapis-r-06","yatay":null},{"ad":"lapis-r-07","yatay":null},{"ad":"lapis-r-08","yatay":null},{"ad":"lapis-r-09","yatay":null},{"ad":"lapis-r-10","yatay":null},{"ad":"lapis-r-11","yatay":null},{"ad":"lapis-r-12","yatay":null},{"ad":"lapis-r-13","yatay":null},{"ad":"lapis-r-14","yatay":null},{"ad":"lapis-w220347","yatay":true},{"ad":"lapis-w220348","yatay":true},{"ad":"lapis-w220354","yatay":true},{"ad":"lapis-w220360","yatay":true},{"ad":"lapis-w220367","yatay":true}]],["Bitmiş Hâli",[{"ad":"lapis-y-01","yatay":null},{"ad":"lapis-y-02","yatay":null},{"ad":"lapis-y-03","yatay":null},{"ad":"lapis-y-04","yatay":null},{"ad":"lapis-y-05","yatay":null},{"ad":"lapis-y-06","yatay":null},{"ad":"lapis-y-07","yatay":null},{"ad":"lapis-y-08","yatay":null},{"ad":"lapis-y-09","yatay":null},{"ad":"lapis-y-10","yatay":null},{"ad":"lapis-y-12","yatay":null},{"ad":"lapis-y-13","yatay":null},{"ad":"lapis-y-14","yatay":null},{"ad":"lapis-w190293","yatay":false},{"ad":"lapis-w190301","yatay":false},{"ad":"lapis-w190304","yatay":true},{"ad":"lapis-w190311","yatay":true}]]]},"ks-villa":{"asamalar":[["3B Proje",[{"ad":"ks-villa-01","yatay":null},{"ad":"ks-villa-02","yatay":null},{"ad":"ks-villa-03","yatay":null},{"ad":"ks-villa-05","yatay":null},{"ad":"ks-villa-06","yatay":null},{"ad":"ks-villa-07","yatay":null},{"ad":"ks-villa-08","yatay":null},{"ad":"ks-villa-09","yatay":null},{"ad":"ks-villa-b-05","yatay":null},{"ad":"ks-villa-b-06","yatay":null},{"ad":"ks-villa-b-07","yatay":null},{"ad":"ks-villa-w190172","yatay":true},{"ad":"ks-villa-w190176","yatay":true},{"ad":"ks-villa-w190177","yatay":true},{"ad":"ks-villa-w190179","yatay":true},{"ad":"ks-villa-w220299","yatay":true}]],["Hafriyat ve Kaba İnşaat",[{"ad":"ks-villa-b-01","yatay":null},{"ad":"ks-villa-b-02","yatay":null},{"ad":"ks-villa-b-03","yatay":null},{"ad":"ks-villa-b-04","yatay":null},{"ad":"ks-villa-w220294","yatay":true}]]]},"concept-12-bozaci":{"asamalar":[["3B Proje",[{"ad":"c12-bozaci-15","yatay":true},{"ad":"c12-bozaci-16","yatay":true},{"ad":"c12-bozaci-17","yatay":true},{"ad":"c12-bozaci-w200010","yatay":true},{"ad":"c12-bozaci-w200014","yatay":true},{"ad":"c12-bozaci-w200020","yatay":true},{"ad":"c12-bozaci-w200022","yatay":true},{"ad":"c12-bozaci-w200025","yatay":true},{"ad":"c12-bozaci-w200026","yatay":true},{"ad":"c12-bozaci-w200028","yatay":true}]],["Yapım Aşaması",[{"ad":"concept-12-asama-01","yatay":null},{"ad":"concept-12-asama-02","yatay":null},{"ad":"concept-12-asama-03","yatay":null}]],["Bitmiş Dış Cephe",[{"ad":"c12-bozaci-03","yatay":true},{"ad":"c12-bozaci-02","yatay":true},{"ad":"c12-bozaci-w200005","yatay":true},{"ad":"c12-bozaci-w200006","yatay":true},{"ad":"c12-bozaci-w200007","yatay":true},{"ad":"c12-bozaci-04","yatay":true},{"ad":"c12-bozaci-w200009","yatay":true},{"ad":"c12-bozaci-05","yatay":true},{"ad":"c12-bozaci-06","yatay":true},{"ad":"c12-bozaci-07","yatay":true},{"ad":"c12-bozaci-w200030","yatay":true},{"ad":"c12-bozaci-w200032","yatay":true},{"ad":"c12-bozaci-08","yatay":true},{"ad":"c12-bozaci-w200034","yatay":true},{"ad":"c12-bozaci-w200035","yatay":true},{"ad":"c12-bozaci-w200036","yatay":true},{"ad":"c12-bozaci-01","yatay":true},{"ad":"c12-bozaci-w200038","yatay":true},{"ad":"c12-bozaci-09","yatay":true},{"ad":"c12-bozaci-10","yatay":true},{"ad":"concept-12-teslim-01","yatay":null}]],["Bitmiş İç Mekân",[{"ad":"c12-bozaci-11","yatay":true},{"ad":"c12-bozaci-12","yatay":true},{"ad":"c12-bozaci-13","yatay":true},{"ad":"c12-bozaci-w200011","yatay":true},{"ad":"c12-bozaci-w200012","yatay":true},{"ad":"c12-bozaci-w200015","yatay":true},{"ad":"c12-bozaci-w200018","yatay":true},{"ad":"c12-bozaci-14","yatay":true},{"ad":"c12-bozaci-w200021","yatay":true},{"ad":"c12-bozaci-w200023","yatay":true},{"ad":"c12-bozaci-w200031","yatay":true},{"ad":"c12-bozaci-w200041","yatay":true},{"ad":"c12-bozaci-w200042","yatay":true},{"ad":"c12-bozaci-w200043","yatay":true},{"ad":"c12-bozaci-w200044","yatay":true},{"ad":"c12-bozaci-w200045","yatay":true},{"ad":"c12-bozaci-w200046","yatay":true},{"ad":"c12-bozaci-w200047","yatay":true},{"ad":"c12-bozaci-w200048","yatay":true}]]]},"concept-life-12":{"asamalar":[["3B Proje",[{"ad":"life12-04","yatay":true},{"ad":"life12-w200050","yatay":true},{"ad":"life12-w200051","yatay":true},{"ad":"life12-w200052","yatay":true},{"ad":"life12-05","yatay":true},{"ad":"life12-w200054","yatay":true},{"ad":"life12-w200055","yatay":true},{"ad":"life12-w200056","yatay":true},{"ad":"life12-06","yatay":true},{"ad":"life12-07","yatay":true},{"ad":"life12-w200059","yatay":true},{"ad":"life12-w200060","yatay":true},{"ad":"life12-w200061","yatay":true},{"ad":"life12-w200062","yatay":true},{"ad":"life12-w200063","yatay":true},{"ad":"life12-w200064","yatay":true},{"ad":"life12-02","yatay":true},{"ad":"life12-03","yatay":true},{"ad":"life12-w200067","yatay":true},{"ad":"life12-08","yatay":true},{"ad":"life12-w200069","yatay":true},{"ad":"life12-w200070","yatay":true},{"ad":"life12-w200071","yatay":true},{"ad":"life12-w200072","yatay":true},{"ad":"life12-09","yatay":true},{"ad":"life12-w200077","yatay":true},{"ad":"life12-w200078","yatay":true},{"ad":"life12-10","yatay":true},{"ad":"life12-w200095","yatay":true},{"ad":"life12-01","yatay":true},{"ad":"life12-w200098","yatay":true},{"ad":"life12-w200099","yatay":true},{"ad":"life12-06","yatay":true},{"ad":"life12-w200101","yatay":true},{"ad":"life12-w200102","yatay":true}]],["Temel",[{"ad":"life12-w200076","yatay":false},{"ad":"life12-w200079","yatay":false},{"ad":"life12-w200080","yatay":false},{"ad":"life12-w200081","yatay":false},{"ad":"life12-w200087","yatay":false},{"ad":"life12-w200088","yatay":false},{"ad":"life12-w200090","yatay":false},{"ad":"life12-w200091","yatay":false}]],["Karkas",[{"ad":"life12-11","yatay":false},{"ad":"life12-w200083","yatay":false},{"ad":"life12-12","yatay":false},{"ad":"life12-w200089","yatay":false},{"ad":"life12-w200093","yatay":false},{"ad":"life12-12","yatay":false}]],["Cephe ve İskele",[{"ad":"life12-w051174","yatay":false},{"ad":"life12-w051173","yatay":false},{"ad":"life12-w051175","yatay":false},{"ad":"life12-w051176","yatay":false},{"ad":"life12-w051178","yatay":false},{"ad":"life12-w051179","yatay":false},{"ad":"life12-w051180","yatay":false},{"ad":"life12-w051181","yatay":false}]],["Yerden Isıtma",[{"ad":"life12-w051182","yatay":false},{"ad":"life12-w051183","yatay":false},{"ad":"life12-w051184","yatay":false},{"ad":"life12-w051186","yatay":false},{"ad":"life12-w051187","yatay":false},{"ad":"life12-w051188","yatay":false},{"ad":"life12-w051189","yatay":false},{"ad":"life12-w051190","yatay":false},{"ad":"life12-w051191","yatay":false},{"ad":"life12-w051192","yatay":false},{"ad":"life12-w051193","yatay":false},{"ad":"life12-w051194","yatay":false},{"ad":"life12-w051195","yatay":false},{"ad":"life12-w051196","yatay":false},{"ad":"life12-w051197","yatay":false}]],["Duvar ve Sıva",[{"ad":"life12-w051198","yatay":false},{"ad":"life12-w051199","yatay":false},{"ad":"life12-w0511100","yatay":false},{"ad":"life12-w0511101","yatay":false},{"ad":"life12-w0511102","yatay":false},{"ad":"life12-w0511103","yatay":false},{"ad":"life12-w0511104","yatay":false}]]]},"concept-15":{"asamalar":[["3B Proje",[{"ad":"concept-15-w200109","yatay":true},{"ad":"concept-15-w200110","yatay":true},{"ad":"concept-15-w200111","yatay":true},{"ad":"concept-15-b-14","yatay":true},{"ad":"concept-15-w200113","yatay":true},{"ad":"concept-15-w200114","yatay":true},{"ad":"concept-15-b-15","yatay":true},{"ad":"concept-15-w200116","yatay":true},{"ad":"concept-15-w200117","yatay":true},{"ad":"concept-15-b-16","yatay":true},{"ad":"concept-15-w200119","yatay":true},{"ad":"concept-15-b-17","yatay":true},{"ad":"concept-15-w200121","yatay":true},{"ad":"concept-15-w200122","yatay":true},{"ad":"concept-15-w200123","yatay":true},{"ad":"concept-15-w200124","yatay":true},{"ad":"concept-15-w200125","yatay":true}]],["Kaba İnşaat",[{"ad":"concept-15-w200106","yatay":false},{"ad":"concept-15-w200130","yatay":false}]],["Yerden Isıtma",[{"ad":"concept-15-w200105","yatay":false},{"ad":"concept-15-w200131","yatay":false},{"ad":"concept-15-w200144","yatay":false}]],["Cephe ve Çevre Düzeni",[{"ad":"concept-15-w200135","yatay":false},{"ad":"yerleske-04","yatay":false},{"ad":"concept-15-w200172","yatay":false}]],["Bitmiş Dış Cephe",[{"ad":"concept-15-b-06","yatay":false},{"ad":"concept-15-w200104","yatay":false},{"ad":"concept-15-b-05","yatay":false},{"ad":"yerleske-03","yatay":false},{"ad":"concept-15-b-06","yatay":false},{"ad":"concept-15-b-01","yatay":false},{"ad":"concept-15-b-08","yatay":false},{"ad":"concept-15-w200134","yatay":false},{"ad":"concept-15-w200136","yatay":false},{"ad":"yerleske-02","yatay":false},{"ad":"yerleske-05","yatay":false},{"ad":"yerleske-01","yatay":false},{"ad":"concept-15-w200140","yatay":false},{"ad":"yerleske-03","yatay":false},{"ad":"concept-15-b-03","yatay":false},{"ad":"concept-15-w200146","yatay":false},{"ad":"concept-15-b-02","yatay":false},{"ad":"concept-15-b-07","yatay":false},{"ad":"concept-15-w200150","yatay":false},{"ad":"concept-15-b-04","yatay":false},{"mevcut":true}]],["Bitmiş İç Mekân",[{"ad":"concept-15-w200107","yatay":false},{"ad":"concept-15-w200127","yatay":false},{"ad":"concept-15-b-09","yatay":false},{"ad":"concept-15-b-10","yatay":false},{"ad":"concept-15-w200152","yatay":false},{"ad":"concept-15-b-11","yatay":false},{"ad":"concept-15-b-12","yatay":false},{"ad":"concept-15-w200156","yatay":false},{"ad":"concept-15-w200158","yatay":false},{"ad":"concept-15-b-13","yatay":false},{"ad":"concept-15-w200160","yatay":false},{"ad":"concept-15-b-09","yatay":false},{"ad":"concept-15-w200163","yatay":false},{"ad":"concept-15-w200164","yatay":false},{"ad":"concept-15-w200166","yatay":false},{"ad":"concept-15-w200167","yatay":false},{"ad":"concept-15-w200168","yatay":false},{"ad":"concept-15-w200169","yatay":false},{"ad":"concept-15-w200170","yatay":false},{"ad":"concept-15-w200171","yatay":false}]]]},"karaman-villa":{"asamalar":[["3B Dış Cephe",[{"ad":"karaman-10","yatay":true},{"ad":"karaman-w200221","yatay":true},{"ad":"karaman-12","yatay":true},{"ad":"karaman-w200223","yatay":true},{"ad":"karaman-11","yatay":true},{"ad":"karaman-w200225","yatay":true}]],["3B İç Mekân",[{"ad":"karaman-13","yatay":true},{"ad":"karaman-w200191","yatay":true},{"ad":"karaman-14","yatay":true},{"ad":"karaman-w200193","yatay":true},{"ad":"karaman-w200194","yatay":true},{"ad":"karaman-w200199","yatay":false},{"ad":"karaman-w200200","yatay":true},{"ad":"karaman-15","yatay":true},{"ad":"karaman-18","yatay":true},{"ad":"karaman-16","yatay":true},{"ad":"karaman-17","yatay":true},{"ad":"iskenderbey-11","yatay":true},{"ad":"life12-09","yatay":true},{"ad":"karaman-w200212","yatay":true},{"ad":"mt-tanta-14","yatay":true},{"ad":"karaman-w200214","yatay":true},{"ad":"karaman-w200215","yatay":true},{"ad":"mt-tanta-15","yatay":true},{"ad":"ecolak-09","yatay":true},{"ad":"karaman-w200219","yatay":true},{"ad":"karaman-w200226","yatay":true},{"ad":"karaman-w200228","yatay":true},{"ad":"karaman-w200229","yatay":true},{"ad":"karaman-w200231","yatay":true},{"ad":"karaman-w200233","yatay":true},{"ad":"karaman-w200236","yatay":true},{"ad":"life12-10","yatay":true},{"ad":"karaman-w200238","yatay":true},{"ad":"karaman-w200239","yatay":true},{"ad":"karaman-w200241","yatay":true}]],["Uygulama",[{"ad":"sa-villa-02","yatay":null},{"ad":"sa-villa-03","yatay":null},{"ad":"sa-villa-04","yatay":null},{"ad":"sa-villa-05","yatay":null},{"ad":"sa-villa-06","yatay":null},{"ad":"sa-villa-01","yatay":null},{"ad":"karaman-w200185","yatay":false},{"ad":"karaman-w200197","yatay":true},{"ad":"karaman-w200203","yatay":false},{"ad":"karaman-w200205","yatay":false},{"ad":"karaman-w200206","yatay":false}]],["Bitmiş Hâli",[{"ad":"karaman-02","yatay":false},{"ad":"karaman-03","yatay":false},{"ad":"karaman-06","yatay":true},{"ad":"karaman-07","yatay":true},{"ad":"karaman-01","yatay":true},{"ad":"karaman-w200188","yatay":false},{"ad":"karaman-04","yatay":false},{"ad":"karaman-05","yatay":false},{"ad":"karaman-09","yatay":false},{"ad":"karaman-08","yatay":false},{"ad":"karaman-w200234","yatay":false}]]]},"kuzuluk-mustakil-villa":{"asamalar":[["3B Proje",[{"ad":"kuzuluk-01","yatay":true},{"ad":"kuzuluk-w200255","yatay":true},{"ad":"kuzuluk-02","yatay":true},{"ad":"kuzuluk-03","yatay":true},{"ad":"kuzuluk-04","yatay":true},{"ad":"kuzuluk-05","yatay":true},{"ad":"kuzuluk-06","yatay":true},{"ad":"kuzuluk-w200261","yatay":true},{"ad":"kuzuluk-w200262","yatay":true},{"ad":"kuzuluk-07","yatay":true},{"ad":"kuzuluk-08","yatay":true},{"ad":"kuzuluk-09","yatay":true},{"ad":"kuzuluk-07","yatay":true},{"ad":"kuzuluk-08","yatay":true},{"ad":"kuzuluk-w200279","yatay":true}]],["Uygulama",[{"ad":"kuzuluk-11","yatay":false},{"ad":"kuzuluk-w200266","yatay":false},{"ad":"kuzuluk-w200267","yatay":false},{"ad":"kuzuluk-10","yatay":true},{"ad":"kuzuluk-12","yatay":false},{"ad":"kuzuluk-13","yatay":false},{"ad":"kuzuluk-w200271","yatay":false},{"ad":"kuzuluk-w200272","yatay":false},{"ad":"kuzuluk-w200273","yatay":false},{"ad":"kuzuluk-14","yatay":false},{"ad":"kuzuluk-w200275","yatay":false}]]]},"yazlik-villa":{"asamalar":[["3B Proje",[{"ad":"yazlik-villa-01","yatay":true},{"ad":"yazlik-villa-02","yatay":true},{"ad":"yazlik-villa-03","yatay":true},{"ad":"yazlik-villa-04","yatay":true},{"ad":"yazlik-villa-05","yatay":true},{"ad":"yazlik-villa-06","yatay":true},{"ad":"yazlik-villa-07","yatay":true},{"ad":"yazlik-villa-w200298","yatay":true}]],["Kaba İnşaat ve Cephe",[{"ad":"yazlik-villa-09","yatay":false},{"ad":"yazlik-villa-w200282","yatay":false},{"ad":"yazlik-villa-10","yatay":false},{"ad":"yazlik-villa-w200284","yatay":false},{"ad":"yazlik-villa-08","yatay":false},{"ad":"yazlik-villa-11","yatay":false},{"ad":"yazlik-villa-w200287","yatay":false},{"ad":"yazlik-k1","yatay":null},{"ad":"yazlik-k2","yatay":null},{"ad":"yazlik-k6","yatay":null}]],["İç İşler",[{"ad":"yazlik-villa-12","yatay":false},{"ad":"yazlik-villa-w200289","yatay":false},{"ad":"yazlik-villa-13","yatay":false},{"ad":"yazlik-villa-w200291","yatay":false},{"ad":"yazlik-k3","yatay":null},{"ad":"yazlik-k4","yatay":null},{"ad":"yazlik-k5","yatay":null},{"mevcut":true}]]]},"st-villa":{"ekle":{"Temel":[{"ad":"st-villa-w051137","yatay":false}],"Karkas ve Duvar":[{"ad":"st-villa-w051142","yatay":false},{"ad":"st-villa-w051150","yatay":false},{"ad":"st-villa-w051151","yatay":false},{"ad":"st-villa-w051165","yatay":false}],"Cephe":[{"ad":"st-villa-w051148","yatay":false},{"ad":"st-villa-w051149","yatay":false},{"ad":"st-villa-w051162","yatay":false},{"ad":"st-villa-w051163","yatay":false}],"Son Durum":[{"ad":"st-villa-w051159","yatay":false}]}},"ns-villa":{"ekle":{"Ahşap Çatı ve Yalıtım":[{"ad":"ns-villa-w051129","yatay":true}]}},"sa-klasik-villa":{"ekle":{"Temel ve Karkas":[{"ad":"sahin-villa-w051172","yatay":false}]}}};
  Object.keys(PLAN).forEach(function (slug) {
    var p = find(slug), c = PLAN[slug]; if (!p) return;
    if (c.ekleGaleri) { c.ekleGaleri.forEach(function (o) { p.gallery.push(item(o, false)); }); return; }
    if (c.ekle) {
      c.ekle.forEach && 0;
      (p.asamalar || []).forEach(function (a) { (c.ekle[a.ad] || []).forEach(function (o) { a.gorseller.push(item(o, false)); }); });
      return;
    }
    var eski = p.gallery || [], mevcut = eski.filter(function (x) { return typeof x === "object" && x && x.video; });
    var kalan = eski.filter(function (x) { return !(typeof x === "object" && x && x.video); });
    p.asamalar = c.asamalar.map(function (st) {
      var ilk = true, liste = [];
      st[1].forEach(function (o) {
        if (o.mevcut) { mevcut.forEach(function (v) { liste.push(v); }); mevcut = []; return; }
        var x = item(o, ilk && o.yatay === true); if (o.yatay === true) ilk = false; liste.push(x);
      });
      return { ad: st[0], gorseller: liste };
    });
    // Aşamalara girmeyen eski görseller (Instagram kareleri vb.) son aşamaya
    var gor = {}; p.asamalar.forEach(function (a) { a.gorseller.forEach(function (x) { gor[typeof x === "string" ? x : (x.src || x.video)] = 1; }); });
    var son = p.asamalar[p.asamalar.length - 1]; p.asamalar.forEach(function (a) { if (/Dış Cephe/.test(a.ad) && !/3B/.test(a.ad)) son = a; });
    kalan.forEach(function (x) { var k = typeof x === "string" ? x : x.src; if (!gor[k]) son.gorseller.push(x); });
    delete p.gallery;
  });
})();
