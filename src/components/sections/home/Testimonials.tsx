const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Pet Adopter",
    review:
      "PawGuard helped me find my best friend. The process was simple and trustworthy.",
  },
  {
    name: "Rahul Sharma",
    role: "Volunteer",
    review:
      "Reporting rescued animals has never been easier. Amazing platform!",
  },
  {
    name: "Emily Davis",
    role: "Pet Owner",
    review:
      "I found my lost dog within a day thanks to PawGuard's Lost & Found feature.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">What People Say</h2>
          <p className="mt-4 text-gray-600">
            Trusted by thousands of pet lovers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <p className="mb-6 italic text-gray-600">
                &ldquo;{item.review}&rdquo;
              </p>

              <h3 className="text-xl font-semibold">
                {item.name}
              </h3>

              <p className="text-gray-500">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}