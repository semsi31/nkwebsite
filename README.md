# NK Temizlik Web Sitesi

Next.js App Router, TypeScript, Tailwind CSS ve Supabase ile hazırlanmış temizlik ürünleri tanıtım sitesi ve admin paneli.

## Kurulum

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

`.env.local` içinde şu değişkenleri Supabase proje bilgilerinizle doldurun:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Service role key frontend veya Vercel public environment değişkenlerine eklenmemelidir.

## Supabase

Database şemasını Supabase SQL Editor içinde `src/lib/supabase/schema.sql` dosyasından uygulayın.

Önerilen Storage bucket adları:

- `product-images`
- `hero-images`
- `category-images`
- `site-assets`

Ürün görsel yükleme için Supabase Dashboard > Storage > New bucket üzerinden şu bucket oluşturulmalı:

- name: `product-images`
- public bucket: `true`

Admin ürün formu `jpg`, `jpeg`, `png` ve `webp` görselleri bu bucket içine benzersiz dosya adıyla yükler ve public URL değerini `products.image_url` alanına kaydeder.

Hero slider görselleri için Supabase Dashboard > Storage > New bucket üzerinden şu bucket oluşturulmalı:

- name: `hero-images`
- public bucket: `true`

Admin slider formu `jpg`, `jpeg`, `png` ve `webp` görselleri bu bucket içine benzersiz dosya adıyla yükler ve public URL değerini `hero_slides.background_image_url` alanına kaydeder.

Storage policy örneği:

```sql
create policy "Public read hero images"
on storage.objects for select
using (bucket_id = 'hero-images');

create policy "Authenticated users can upload hero images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'hero-images');

create policy "Authenticated users can update hero images"
on storage.objects for update
to authenticated
using (bucket_id = 'hero-images')
with check (bucket_id = 'hero-images');

create policy "Authenticated users can delete hero images"
on storage.objects for delete
to authenticated
using (bucket_id = 'hero-images');
```

## Deploy

Vercel deploy öncesi:

- `NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_ANON_KEY` environment variable olarak girilmeli.
- Supabase tabloları `schema.sql` ile oluşturulmuş olmalı.
- Admin kullanıcı Supabase Auth üzerinde oluşturulmalı.
- `npm run lint` ve `npm run build` hatasız çalışmalı.

## Kontrol Komutları

```bash
npm run lint
npm run build
```
