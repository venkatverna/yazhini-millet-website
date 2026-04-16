export const TrustSection = () => {
  return (
    <section className="py-16 bg-amber-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-emerald-900 mb-8">Trusted Quality</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">No Preservatives</h3>
            <p className="text-sm text-gray-600">Pure ingredients with no artificial additives.</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">Homemade Care</h3>
            <p className="text-sm text-gray-600">Small-batch recipes made with care.</p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">Naturally Sourced</h3>
            <p className="text-sm text-gray-600">Ingredients sourced from trusted growers.</p>
          </div>
        </div>
      </div>
    </section>
  );
};