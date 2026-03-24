import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const CheckoutPage = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    city: "",
    street: "",
    house: "",
    apartment: "",
    phone: "",
    paymentMethod: "cash",
    note: ""
  });

  if (!items.length) {
    return <p>{t("cart.empty")}</p>;
  }

  if (!isAuthenticated) {
    return <p>{t("checkout.authRequired")}</p>;
  }

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      await api.post("/orders", {
        items: items.map((item) => ({ productId: item.id, qty: item.qty })),
        deliveryAddress: {
          city: form.city,
          street: form.street,
          house: form.house,
          apartment: form.apartment,
          phone: form.phone
        },
        paymentMethod: form.paymentMethod,
        note: form.note
      });

      clearCart();
      alert(t("checkout.success"));
      navigate("/orders");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Order creation failed");
    }
  };

  return (
    <section>
      <h1>{t("checkout.title")}</h1>
      <p>
        {t("common.total")}: ${total.toFixed(2)}
      </p>

      <form className="grid-form" onSubmit={submit}>
        <input
          placeholder={t("checkout.city")}
          value={form.city}
          onChange={(event) => setForm({ ...form, city: event.target.value })}
          required
        />
        <input
          placeholder={t("checkout.street")}
          value={form.street}
          onChange={(event) => setForm({ ...form, street: event.target.value })}
          required
        />
        <input
          placeholder={t("checkout.house")}
          value={form.house}
          onChange={(event) => setForm({ ...form, house: event.target.value })}
          required
        />
        <input
          placeholder={t("checkout.apartment")}
          value={form.apartment}
          onChange={(event) => setForm({ ...form, apartment: event.target.value })}
        />
        <input
          placeholder={t("checkout.phone")}
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
          required
        />

        <select
          value={form.paymentMethod}
          onChange={(event) => setForm({ ...form, paymentMethod: event.target.value })}
        >
          <option value="cash">{t("checkout.cash")}</option>
          <option value="card">{t("checkout.card")}</option>
        </select>

        <textarea
          placeholder={t("checkout.note")}
          value={form.note}
          onChange={(event) => setForm({ ...form, note: event.target.value })}
        />

        {error && <p className="error-text">{error}</p>}

        <button type="submit">{t("checkout.submit")}</button>
      </form>
    </section>
  );
};

export default CheckoutPage;
