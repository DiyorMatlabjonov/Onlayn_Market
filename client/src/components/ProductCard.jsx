import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";

const pickLocalized = (value, lang) => {
  const normalized = lang.startsWith("ru") ? "ru" : lang.startsWith("uz") ? "uz" : "en";
  return value?.[normalized] || value?.en || "";
};

const ProductCard = ({ product }) => {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-image">
        {product.image ? <img src={product.image} alt={pickLocalized(product.name, i18n.language)} /> : "IMG"}
      </div>
      <h3>{pickLocalized(product.name, i18n.language)}</h3>
      <p>{pickLocalized(product.description, i18n.language)}</p>
      <div className="product-meta">
        <strong>${product.price.toFixed(2)}</strong>
        <span>{product.deliveryMinutes} min</span>
      </div>
      <button type="button" onClick={() => addToCart(product)}>
        {t("common.addToCart")}
      </button>
    </article>
  );
};

export default ProductCard;
