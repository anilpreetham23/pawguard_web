const steps = [
  {
    number: "01",
    title: "Browse Pets",
    description: "Explore hundreds of verified pets available for adoption.",
  },
  {
    number: "02",
    title: "Submit Request",
    description: "Send an adoption request directly to the shelter or owner.",
  },
  {
    number: "03",
    title: "Meet & Adopt",
    description: "Complete the adoption process and welcome your new companion.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">How It Works</h2>
          <p className="mt-4 text-gray-600">
            Adopting your new best friend is simple.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border p-8 text-center shadow-sm transition hover:shadow-lg"
            >
              <div className="mb-6 text-5xl font-bold text-blue-600">
                {step.number}
              </div>

              <h3 className="mb-4 text-2xl font-semibold">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}