import Image from "next/image";

const lookbookImages = [
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1525517450344-d08dc1cf0c19?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80",
];

export default function LookbookPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Lookbook</span>
        <h1 className="text-3xl font-semibold text-neutral-900">S/S 25 Visual Diary</h1>
        <p className="text-sm text-neutral-500">
          Journey behind the lens with creative director Aria Nouri. Each look pairs sculptural
          tailoring with tactile fabrics sourced across Europe.
        </p>
      </div>

      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {lookbookImages.map((image) => (
          <div key={image} className="mb-6 overflow-hidden rounded-[40px] border border-neutral-200">
            <Image src={image} alt="Lookbook imagery" width={800} height={1200} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
