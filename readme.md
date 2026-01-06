örsel taslak (wireframe) düzenine uygun olarak geliştirilen uygulamanın temel özellikleri şunlardır:

Dinamik Arama: Kullanıcılar isim girerek Türkiye (TR) veritabanına göre yaş tahmini sorgusu yapabilirler.

Kart Listeleme: Yapılan her başarılı arama, "Kart Listesi" bölümüne yeni bir kart olarak eklenir.

Detay Paneli: Kartlar üzerindeki "Detay" butonuna tıklandığında, ilgili isme ait ek bilgileri içeren bir modal (detay paneli) açılır.

Gece/Gündüz Modu: Kullanıcının tema tercihi localStorage kullanılarak tarayıcıda saklanır ve sayfa yenilense de korunur.

Hata Yönetimi: Geçersiz isimler veya API hataları durumunda kullanıcıya görsel geri bildirim (Yükleniyor, Sonuç Yok, API Hatası) sağlanır.

🛠️ Teknik Yapı
Proje üç ana dosyadan oluşmaktadır:

index.html: Uygulamanın iskeletini oluşturur. Wireframe'deki Header, Arama, Kart Listesi, Detay Paneli, Hakkımızda ve İletişim bölümlerini içerir.

style.css: Görseldeki kutu düzenini (box-model) sağlar. Kartların ızgara (grid) yapısını ve karanlık mod renk paletini yönetir.

java.js: fetch API ile asenkron veri çekme, kartları dinamik olarak render etme ve tema değiştirme işlevlerini yönetir.

🚀 Kurulum
Dosyaları bir klasöre indirin.

index.html dosyasını herhangi bir modern web tarayıcısında açın.

İsim girerek tahminleri görmeye başlayın.

📸 Arayüz Tasarımı (Wireframe)
Uygulama, hiyerarşik bir blok yapısı üzerine kurulmuştur:

Üst Kısım: Uygulama Başlığı ve Tanımı.

Orta Kısım: Arama çubuğu ve sonuçların listelendiği kart grid yapısı.

Alt Kısım: Statik Hakkımızda ve İletişim bilgileri bölümü.