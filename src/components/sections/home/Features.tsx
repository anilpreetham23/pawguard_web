export default function Features() {
  const features = [
    {
      title: "Pet Adoption",
      description: "Find your perfect furry companion from verified shelters.",
      icon: "🐶",
    },
    {
      title: "Rescue Support",
      description: "Report injured or abandoned animals for immediate help.",
      icon: "🚑",
    },
    {
      title: "Lost & Found",
      description: "Reconnect lost pets with their loving families quickly.",
      icon: "📍",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">Our Services</h2>
          <p className="mt-4 text-gray-600">
            Everything you need to help animals and pet lovers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <div className="mb-4 text-5xl">{feature.icon}</div>
              <h3 className="mb-2 text-2xl font-semibold">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}