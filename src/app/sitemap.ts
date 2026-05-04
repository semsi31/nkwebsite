import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://nkhijyen.com.tr',
      lastModified: new Date(),
    },
    {
      url: 'https://nkhijyen.com.tr/urunler',
      lastModified: new Date(),
    },
    {
      url: 'https://nkhijyen.com.tr/katalog',
      lastModified: new Date(),
    },
    {
      url: 'https://nkhijyen.com.tr/hizmetlerimiz',
      lastModified: new Date(),
    },
    {
      url: 'https://nkhijyen.com.tr/hakkimizda',
      lastModified: new Date(),
    },
    {
      url: 'https://nkhijyen.com.tr/iletisim',
      lastModified: new Date(),
    },
  ]
}