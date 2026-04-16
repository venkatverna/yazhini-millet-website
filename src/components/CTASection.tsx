import { createWhatsAppLink } from "../utils/whatsapp";

export const CTASection = () => {
  return (
    <section className="py-16 bg-emerald-900">
      <div className="max-w-6xl mx-auto px-6 text-center text-white">
        <h2 className="text-3xl font-semibold mb-4">Ready to order?</h2>
        <p className="max-w-2xl mx-auto mb-6 text-sm text-emerald-100">
          Connect with us on WhatsApp and bring home authentic millet nutrition today.
        </p>
        <a
          href={createWhatsAppLink("Yazhini Millet products")}
          className="inline-flex items-center justify-center rounded bg-amber-100 px-6 py-3 text-sm font-semibold text-emerald-900 hover:bg-amber-200 transition-colors"
        >
          Order on WhatsApp
        </a>
      </div>
    </section>
  );
};