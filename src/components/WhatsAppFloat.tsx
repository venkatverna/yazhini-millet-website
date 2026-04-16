import { createWhatsAppLink } from "../utils/whatsapp";

export const WhatsAppFloat = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={createWhatsAppLink("Yazhini Millet products")}
        className="flex items-center gap-2 rounded bg-green-700 px-6 py-3 text-white shadow-lg hover:bg-green-800 transition-colors text-sm font-semibold"
      >
        WhatsApp
      </a>
    </div>
  );
};