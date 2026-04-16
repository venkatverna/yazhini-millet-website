interface ProductCardProps {
  image: string;
  name: string;
  benefits: string[];
  price250g: number;
  price500g: number;
}

export const ProductCard = ({ image, name, benefits, price250g, price500g }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <img src={image} alt={name} className="w-full h-48 object-cover rounded" />
      <h3 className="text-lg font-semibold text-emerald-900 mt-4">{name}</h3>
      <ul className="text-sm text-gray-600 mt-2">
        {benefits.map((benefit, index) => (
          <li key={index}>• {benefit}</li>
        ))}
      </ul>
      <div className="mt-3 mb-4">
        <p className="text-sm">250g: ₹{price250g}</p>
        <p className="text-sm">500g: ₹{price500g}</p>
      </div>
      <button className="bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800 transition-colors w-full text-sm font-semibold">
        Order on WhatsApp
      </button>
    </div>
  );
};