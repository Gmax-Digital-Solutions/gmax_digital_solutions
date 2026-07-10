const categories = [
  {
    name: "Beauty & Skincare",
    body: "UK skincare and beauty brands selling direct to consumer.",
  },
  {
    name: "Fashion & Apparel",
    body: "Clothing and accessories brands built for online retail.",
  },
  {
    name: "Pet Products",
    body: "Product brands serving pet owners across the UK.",
  },
  {
    name: "Home & Living",
    body: "Homeware and living brands selling through their own store.",
  },
];

export default function WhoWeWorkWith() {
  return (
    <section className="bg-surface px-8 py-32 text-on-surface-variant">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 max-w-3xl">
          <h2 className="mb-6 text-4xl font-bold tracking-tight">
            Who we build for
          </h2>

          <p className="text-xl text-on-surface-variant">
            We work with UK e-commerce and product brands — beauty &
            skincare, fashion & apparel, pet products, home & living.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex min-h-[200px] flex-col justify-between rounded-xl bg-white p-10"
            >
              <h3 className="text-xl font-bold">{category.name}</h3>
              <p className="text-on-surface-variant text-sm mt-4">
                {category.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
