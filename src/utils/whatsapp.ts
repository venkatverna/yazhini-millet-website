export const createWhatsAppLink = (productName: string) => {
  const message = `Hi, I would like to order ${productName} from Yazhini Millet.`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
};