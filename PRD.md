# PRD.md — Temizlik Ürünleri Web Sitesi ve Admin Paneli

## 1. Proje Özeti
Bu proje, temizlik ürünleri üreten/tanıtan bir firma için modern, kurumsal ve ürün odaklı bir web sitesi geliştirmeyi amaçlar.

- Ürünlerde **fiyat olmayacak**
- Ürünler **kategoriye bağlı olacak**
- Admin panel üzerinden **tam kontrol sağlanacak**
- Katalog sayfası **flipbook (dergi) şeklinde olacak**
- Deploy: **Vercel + Supabase**

## 2. Menü Yapısı

Header’da sadece şu alanlar olacak:

- Ana Sayfa
- Ürünlerimiz (dropdown)
- Katalog
- Hizmetlerimiz
- Hakkımızda
- İletişim

### Ürünlerimiz Dropdown
- Admin panelden gelen kategoriler listelenecek
- Dinamik olacak
- Pasif kategoriler görünmeyecek

## 3. Ürün Sistemi

### Ürün Liste
- Görsel
- Ürün adı
- Kısa açıklama
- Detay butonu

### Ürün Detay
- Sol: büyük görsel
- Sağ:
  - Ürün adı
  - Açıklama
  - Kategori
  - Breadcrumb

## 4. Katalog (EN KRİTİK KISIM)

Flipbook (dergi) sistemi olacak.

### Özellikler:
- Sayfa çevirme efekti
- Sağ-sol butonlar
- Sayfa numarası
- Zoom
- Fullscreen

### Veri Kaynağı:
- Direkt products tablosundan gelecek

### Kurallar:
- Ürün eklenince → katalogta görünür
- Ürün silinince → katalogdan kalkar
- Pasif ürün → katalogta görünmez

## 5. Admin Panel

### Modüller:
- Login
- Dashboard
- Kategoriler
- Ürünler
- Mesajlar

## 6. Kategori CRUD

Alanlar:
- id
- name
- slug
- description
- is_active
- sort_order

### Kritik Kural:
Kategori silinemez eğer ürün varsa.

Hata mesajı:
"Bu kategoriye bağlı ürün bulunmaktadır."

## 7. Ürün CRUD

Alanlar:
- id
- category_id
- name
- slug
- short_description
- description
- image_url
- is_active
- show_in_catalog

### Kurallar:
- Kategori zorunlu
- Açıklama zorunlu
- Fiyat YOK

## 8. Database (Supabase)

### categories
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  is_active boolean default true
);

### products
create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete restrict,
  name text not null,
  slug text unique,
  description text,
  image_url text,
  is_active boolean default true,
  show_in_catalog boolean default true
);

## 9. Teknoloji Stack

- Next.js
- TypeScript
- Tailwind
- Supabase
- Vercel

## 10. Klasör Yapısı

src/
  app/
    page.tsx
    urunler/
    katalog/
    admin/
  components/
  lib/
  types/

## 11. İş Kuralları

- Kategori olmadan ürün eklenemez
- Ürün silinince katalogdan silinir
- Pasif ürün görünmez
- Dropdown kategoriden beslenir

## 12. Cursor Geliştirme Planı

1. Proje setup
2. Supabase bağlantı
3. UI sayfalar
4. Admin login
5. Kategori CRUD
6. Ürün CRUD
7. Katalog sistemi
8. Deploy

## 13. Cursor İlk Prompt

PRD.md dosyasını incele.

Next.js + TypeScript + Tailwind + Supabase kullanarak proje başlat.

İlk aşamada:
- Layout
- Header
- Route yapısı
- Klasör yapısı

oluştur.

CRUD yazma henüz.
Temiz mimari kur.

## 14. Kabul Kriterleri

- Dropdown çalışıyor
- CRUD çalışıyor
- Kategori silme kuralı var
- Katalog ürünlerden besleniyor
- Flipbook çalışıyor
- Site responsive
- Deploy edilmiş
