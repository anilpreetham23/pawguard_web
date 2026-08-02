export default function Categories() {
  const categories = [
    { name: "Dogs", icon: "🐶" },
    { name: "Cats", icon: "🐱" },
    { name: "Birds", icon: "🦜" },
    { name: "Rabbits", icon: "🐰" },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">Browse by Category</h2>
          <p className="mt-4 text-gray-600">
            Choose your favorite type of companion.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border p-8 text-center transition hover:shadow-lg"
            >
              <div className="mb-4 text-5xl">{category.icon}</div>
              <h3 className="text-xl font-semibold">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}