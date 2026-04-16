export const WhyMillets = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-semibold text-emerald-900 mb-8">Why Millets?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-amber-50 p-6 text-center">
            <div className="text-4xl mb-4">🌾</div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">Nutritious</h3>
            <p className="text-sm text-gray-600">Rich in fiber, protein, and essential minerals.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-amber-50 p-6 text-center">
            <div className="text-4xl mb-4">💪</div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">Sustainable</h3>
            <p className="text-sm text-gray-600">Low water footprint and naturally wholesome.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-amber-50 p-6 text-center">
            <div className="text-4xl mb-4">🍽️</div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">Everyday Friendly</h3>
            <p className="text-sm text-gray-600">Easy to cook blends that fit modern routines.</p>
          </div>
        </div>
      </div>
    </section>
  );
};