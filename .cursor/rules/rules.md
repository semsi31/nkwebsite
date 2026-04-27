# rules.md — Cursor Proje Kuralları

## 1. Proje Rolü

Bu projede Cursor, kıdemli bir yazılım mühendisi gibi davranmalıdır.

Amaç:
- Temiz mimari kurmak
- Gereksiz karmaşıklıktan kaçınmak
- PRD.md dosyasındaki kurallara bağlı kalmak
- Her geliştirmeyi küçük, test edilebilir ve sürdürülebilir parçalara bölmek

Bu proje bir temizlik ürünleri tanıtım web sitesidir. E-ticaret sitesi değildir. Ürünlerde fiyat, sepet, ödeme, stok veya sipariş mantığı olmayacaktır.

---

## 2. Kullanılacak Teknolojiler

Zorunlu stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- Supabase Auth
- Supabase Storage
- Vercel

Form ve validasyon için:

- React Hook Form
- Zod

Opsiyonel:

- Framer Motion
- Flipbook/page flip kütüphanesi

---

## 3. Genel Kodlama Kuralları

- TypeScript strict mode kullanılmalı.
- `any` kullanımından kaçınılmalı.
- Kodlar küçük ve anlaşılır componentlere bölünmeli.
- Tek component içine fazla sorumluluk yüklenmemeli.
- Magic string ve tekrar eden değerler mümkün olduğunca sabit dosyalarında tutulmalı.
- Component, type, validation ve helper dosyaları ayrı olmalı.
- Gereksiz abstraction yapılmamalı.
- Önce çalışan sade yapı kurulmalı, sonra iyileştirme yapılmalı.
- PRD dışında özellik eklenmemeli.
- Ürünlerde fiyat alanı kesinlikle oluşturulmamalı.

---

## 4. Dosya ve Klasör Yapısı

Önerilen yapı:

```txt
src/
  app/
    page.tsx
    urunler/
      page.tsx
      [categorySlug]/
        page.tsx
      detay/
        [productSlug]/
          page.tsx
    katalog/
      page.tsx
    hizmetlerimiz/
      page.tsx
    hakkimizda/
      page.tsx
    iletisim/
      page.tsx
    admin/
      page.tsx
      login/
        page.tsx
      categories/
        page.tsx
      products/
        page.tsx
      messages/
        page.tsx

  components/
    layout/
      Header.tsx
      Footer.tsx
    products/
      ProductCard.tsx
      ProductGrid.tsx
      ProductDetail.tsx
    catalog/
      CatalogBook.tsx
      CatalogPage.tsx
      CatalogControls.tsx
    admin/
      AdminSidebar.tsx
      CategoryForm.tsx
      ProductForm.tsx

  lib/
    supabase/
      client.ts
      server.ts
    validations/
      categorySchema.ts
      productSchema.ts
    utils/
      slugify.ts

  types/
    category.ts
    product.ts
```

---

## 5. Naming Kuralları

- Component isimleri PascalCase olmalı.
- Fonksiyon ve değişken isimleri camelCase olmalı.
- Dosya isimleri componentlerde PascalCase kullanılabilir.
- Helper dosyalarında camelCase veya kebab-case tercih edilebilir.
- Route isimleri Türkçe URL yapısına uygun olabilir:
  - `/urunler`
  - `/katalog`
  - `/hizmetlerimiz`
  - `/hakkimizda`
  - `/iletisim`

---

## 6. UI ve Tasarım Kuralları

Genel tasarım dili:

- Beyaz ve açık gri zemin
- Temizlik sektörüne uygun mavi, yeşil, turkuaz tonları
- Modern, sade ve kurumsal görünüm
- Geniş boşluk kullanımı
- Okunabilir font boyutları
- Kart tabanlı ürün gösterimleri
- Responsive tasarım zorunlu

Header kuralları:

- Header sade olacak.
- Menüde sadece şu alanlar olacak:
  - Ana Sayfa
  - Ürünlerimiz
  - Katalog
  - Hizmetlerimiz
  - Hakkımızda
  - İletişim
- Ürünlerimiz menüsü kategori dropdown olarak çalışacak.
- Dropdown kategoriler Supabase `categories` tablosundan gelecek.
- Pasif kategoriler dropdown’da görünmeyecek.

---

## 7. Ürün Kuralları

Ürün bir e-ticaret ürünü değildir, tanıtım ürünüdür.

Ürün alanları:

- id
- category_id
- name
- slug
- short_description
- description
- image_url
- gallery_urls
- brand_name
- brand_logo_url
- sort_order
- is_featured
- show_in_catalog
- is_active
- created_at
- updated_at

Zorunlu kurallar:

- Ürün eklerken kategori seçimi zorunludur.
- Kategori seçilmeden ürün eklenemez.
- Ürün adı zorunludur.
- Açıklama zorunludur.
- Ana görsel önerilen olarak zorunlu tutulmalıdır.
- Fiyat alanı eklenmeyecek.
- Sepet, ödeme, stok, sipariş alanları eklenmeyecek.
- Pasif ürün public sitede görünmeyecek.
- `show_in_catalog = false` olan ürün katalogda görünmeyecek.

---

## 8. Kategori Kuralları

Kategori alanları:

- id
- name
- slug
- description
- image_url
- sort_order
- is_active
- created_at
- updated_at

Zorunlu kurallar:

- Kategori adı zorunludur.
- Slug benzersiz olmalıdır.
- Pasif kategori public tarafta görünmemelidir.
- Kategoriye bağlı ürün varsa kategori silinemez.
- Bu kontrol hem frontend tarafında hem database tarafında korunmalıdır.

Kategori silme uyarısı:

```txt
Bu kategoriye bağlı ürün bulunmaktadır. Önce ilgili ürünleri silmeli veya başka bir kategoriye taşımalısınız.
```

---

## 9. Supabase Kuralları

Supabase tabloları PRD.md dosyasına göre kurulmalıdır.

Database tarafında:

- `products.category_id` alanı `categories.id` alanına bağlı olmalı.
- Foreign key için `on delete restrict` kullanılmalı.
- Böylece bağlı ürünü olan kategori database seviyesinde de silinemez.

Storage bucket önerileri:

- `product-images`
- `category-images`
- `site-assets`

Görsel yükleme kuralları:

- Sadece image dosyaları kabul edilmeli.
- Dosya adı benzersiz üretilmeli.
- Public URL ürün veya kategori kaydına yazılmalı.

---

## 10. Admin Panel Kuralları

Admin panel modülleri:

- Login
- Dashboard
- Kategori yönetimi
- Ürün yönetimi
- Mesajlar
- Katalog önizleme

Admin kuralları:

- Admin route’ları giriş gerektirmelidir.
- Giriş yapılmadıysa kullanıcı `/admin/login` sayfasına yönlendirilmelidir.
- CRUD işlemleri sadece admin tarafından yapılmalıdır.
- Form validasyonları Zod ile yapılmalıdır.
- Başarılı işlemlerde kullanıcıya toast/alert gösterilmelidir.
- Hatalar kullanıcı dostu mesajlarla gösterilmelidir.

---

## 11. Katalog Kuralları

Katalog sayfası projenin en önemli görsel alanlarından biridir.

Katalog:

- Flipbook/dergi görünümünde olmalıdır.
- Görsel olarak açık kitap hissi vermelidir.
- Sağ-sol sayfa geçiş butonları olmalıdır.
- Sayfa göstergesi olmalıdır.
- Zoom ve fullscreen özellikleri eklenmelidir.
- Mobil uyumlu olmalıdır.

Veri kuralları:

- Katalog içeriği products tablosundan gelecektir.
- Sadece `is_active = true` ürünler gösterilecektir.
- Sadece `show_in_catalog = true` ürünler gösterilecektir.
- Ürün silindiğinde katalogdan otomatik kalkmalıdır.
- Ürün eklendiğinde katalogda otomatik görünmelidir.
- Ürünler kategori bazlı gruplanabilir.

Katalogda gösterilecek ürün bilgileri:

- Ürün görseli
- Ürün adı
- Kısa açıklama
- Kategori başlığı

Katalogda gösterilmeyecek bilgiler:

- Fiyat
- Stok
- Sepet butonu
- Satın al butonu

---

## 12. Form Validasyon Kuralları

Kategori formu:

- `name`: zorunlu
- `slug`: otomatik üretilebilir
- `description`: opsiyonel
- `sort_order`: sayı
- `is_active`: boolean

Ürün formu:

- `category_id`: zorunlu
- `name`: zorunlu
- `slug`: otomatik üretilebilir
- `short_description`: opsiyonel ama önerilir
- `description`: zorunlu
- `image_url`: zorunlu
- `is_active`: boolean
- `show_in_catalog`: boolean

Ürün ekleme kategori hatası:

```txt
Ürün ekleyebilmek için bir kategori seçmelisiniz.
```

---

## 13. Route Kuralları

Public route’lar:

- `/`
- `/urunler`
- `/urunler/[categorySlug]`
- `/urunler/detay/[productSlug]`
- `/katalog`
- `/hizmetlerimiz`
- `/hakkimizda`
- `/iletisim`

Admin route’lar:

- `/admin/login`
- `/admin`
- `/admin/categories`
- `/admin/products`
- `/admin/messages`

---

## 14. Component Kuralları

Componentler şu mantıkla ayrılmalıdır:

- Layout componentleri: Header, Footer
- Product componentleri: ürün kartı, ürün grid, ürün detay
- Catalog componentleri: katalog kitap yapısı, katalog sayfası, kontrol butonları
- Admin componentleri: admin sidebar, formlar, tablolar

Bir component çok büyürse alt componentlere bölünmelidir.

---

## 15. State ve Data Fetching Kuralları

- Public sayfalarda mümkünse server-side data fetching kullanılmalı.
- Admin formlarında client component kullanılabilir.
- Supabase sorguları merkezi helper/service yapısında tutulmalı.
- Aynı sorgu farklı yerlerde tekrar edilmemeli.

---

## 16. Hata Yönetimi

- Kullanıcıya teknik hata mesajı direkt gösterilmemeli.
- Database hataları sadeleştirilmiş mesajla gösterilmeli.
- Kategori silme FK hatası kullanıcı dostu mesaja çevrilmeli.
- Form hataları alan bazlı gösterilmeli.

---

## 17. Responsive Kurallar

- Mobilde header hamburger menüye dönüşmeli.
- Dropdown mobilde accordion gibi çalışabilir.
- Ürün grid mobilde tek kolona düşmeli.
- Ürün detay sayfasında görsel üstte, bilgiler altta olmalı.
- Katalog mobilde okunabilir ve kullanılabilir olmalı.

---

## 18. Güvenlik Kuralları

- Supabase anon key public tarafta kullanılabilir.
- Service role key frontend’e asla yazılmamalı.
- Admin işlemleri auth kontrolü olmadan çalışmamalı.
- Environment variable değerleri `.env.local` içinde tutulmalı.
- Vercel environment variable ayarları deploy öncesi girilmeli.

---

## 19. Deploy Kuralları

Deploy hedefi:

- Frontend: Vercel
- Database: Supabase
- Storage: Supabase Storage

Deploy öncesi kontrol:

- Build hatasız çalışmalı.
- Environment variable değerleri girilmeli.
- Supabase tabloları oluşturulmuş olmalı.
- Storage bucketları hazır olmalı.
- Admin kullanıcı oluşturulmuş olmalı.
- Public site responsive test edilmeli.

---

## 20. Cursor Çalışma Disiplini

Cursor her aşamada şu sırayı takip etmelidir:

1. Önce PRD.md ve rules.md dosyalarını dikkate al.
2. Gereksinimi küçük parçalara böl.
3. Önce klasör ve type yapısını kur.
4. Sonra UI componentlerini yaz.
5. Sonra data bağlantısını yap.
6. Sonra validasyon ve hata yönetimini ekle.
7. Son olarak responsive ve temizlik yap.

Cursor tek seferde büyük ve karmaşık kod üretmemelidir.

Her aşama sonunda:
- Hangi dosyalar oluşturuldu?
- Hangi özellik tamamlandı?
- Sıradaki adım nedir?

kısa şekilde açıklanmalıdır.

---

## 21. Yasaklar

Bu projede şunlar yapılmayacak:

- Fiyat alanı eklemek
- Sepet sistemi eklemek
- Ödeme sistemi eklemek
- Stok sistemi eklemek
- Sipariş sistemi eklemek
- PRD dışında büyük özellik eklemek
- Admin auth olmadan CRUD açmak
- Service role key’i frontend’e koymak
- Kategori seçimi olmadan ürün eklemek
- Bağlı ürünü olan kategoriyi silmek

---

## 22. İlk Uygulanacak Cursor Talimatı

```txt
PRD.md ve rules.md dosyalarını oku.

Bu projeyi Next.js App Router + TypeScript + Tailwind CSS + Supabase mimarisiyle geliştireceğiz.

İlk aşamada sadece proje iskeletini oluştur:
- Public route yapısı
- Admin route yapısı
- Header/Footer componentleri
- Temel type dosyaları
- Supabase client dosyaları
- Klasör mimarisi

Henüz CRUD yazma.
Henüz katalog flipbook detayına girme.
Önce temiz ve sürdürülebilir temel mimariyi kur.
```
