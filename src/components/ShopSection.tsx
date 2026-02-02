export default function ShopSection() {
  return (
    <div className="max-w-5xl mx-auto py-20 flex flex-col gap-6">
      <h2 className="text-4xl font-bold text-center">Shop</h2>
      <p className="text-center text-zinc-600 dark:text-zinc-400">
        Browse and purchase amazing artworks.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <div className="border p-4 rounded shadow hover:shadow-lg transition">
          <h3 className="font-semibold">Artwork 1</h3>
          <p className="text-zinc-500">Price: $100</p>
        </div>
        <div className="border p-4 rounded shadow hover:shadow-lg transition">
          <h3 className="font-semibold">Artwork 2</h3>
          <p className="text-zinc-500">Price: $120</p>
        </div>
      </div>
    </div>
  )
}