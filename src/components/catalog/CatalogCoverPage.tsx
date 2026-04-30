import Image from "next/image";

export function CatalogCoverPage() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <Image
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fill
        priority
        src="/catalog/catalog-cover.jpg"
      />
    </div>
  );
}
