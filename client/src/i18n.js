import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const savedLanguage = localStorage.getItem("lang") || "ru";

const resources = {
  ru: {
    translation: {
      brand: "Green Basket",
      nav: {
        home: "Главная",
        cart: "Корзина",
        orders: "Мои заказы",
        login: "Войти",
        register: "Регистрация",
        logout: "Выход"
      },
      common: {
        search: "Поиск",
        category: "Категория",
        all: "Все",
        loading: "Загрузка...",
        save: "Сохранить",
        checkout: "Оформить заказ",
        addToCart: "В корзину",
        empty: "Пусто",
        total: "Итого",
        qty: "Кол-во"
      },
      home: {
        title: "Свежие продукты с доставкой",
        subtitle: "Закажите продукты онлайн и получите доставку до двери.",
        noProducts: "Товары не найдены"
      },
      cart: {
        title: "Корзина",
        empty: "Ваша корзина пуста",
        toCheckout: "Перейти к оформлению"
      },
      checkout: {
        title: "Оформление доставки",
        authRequired: "Чтобы оформить заказ, войдите в аккаунт.",
        city: "Город",
        street: "Улица",
        house: "Дом",
        apartment: "Квартира",
        phone: "Телефон",
        payment: "Оплата",
        note: "Комментарий",
        cash: "Наличными",
        card: "Картой",
        submit: "Подтвердить заказ",
        success: "Заказ успешно создан"
      },
      auth: {
        loginTitle: "Вход",
        registerTitle: "Регистрация",
        name: "Имя",
        email: "Email",
        password: "Пароль",
        phone: "Телефон",
        submitLogin: "Войти",
        submitRegister: "Создать аккаунт"
      },
      orders: {
        title: "Мои заказы",
        noOrders: "Заказов пока нет",
        status: "Статус",
        created: "Создан"
      },
      status: {
        pending: "Новый",
        confirmed: "Подтвержден",
        packed: "Собран",
        on_the_way: "В пути",
        delivered: "Доставлен",
        cancelled: "Отменен"
      }
    }
  },
  uz: {
    translation: {
      brand: "Green Basket",
      nav: {
        home: "Bosh sahifa",
        cart: "Savat",
        orders: "Buyurtmalarim",
        login: "Kirish",
        register: "Ro'yxatdan o'tish",
        logout: "Chiqish"
      },
      common: {
        search: "Qidirish",
        category: "Kategoriya",
        all: "Barchasi",
        loading: "Yuklanmoqda...",
        save: "Saqlash",
        checkout: "Buyurtma berish",
        addToCart: "Savatga",
        empty: "Bo'sh",
        total: "Jami",
        qty: "Soni"
      },
      home: {
        title: "Yangi mahsulotlar yetkazib berish bilan",
        subtitle: "Mahsulotlarni onlayn buyurtma qiling va eshikkacha oling.",
        noProducts: "Mahsulot topilmadi"
      },
      cart: {
        title: "Savat",
        empty: "Savatingiz bo'sh",
        toCheckout: "Buyurtmaga o'tish"
      },
      checkout: {
        title: "Yetkazib berishni rasmiylashtirish",
        authRequired: "Buyurtma berish uchun tizimga kiring.",
        city: "Shahar",
        street: "Ko'cha",
        house: "Uy",
        apartment: "Xonadon",
        phone: "Telefon",
        payment: "To'lov",
        note: "Izoh",
        cash: "Naqd",
        card: "Karta",
        submit: "Buyurtmani tasdiqlash",
        success: "Buyurtma muvaffaqiyatli yaratildi"
      },
      auth: {
        loginTitle: "Kirish",
        registerTitle: "Ro'yxatdan o'tish",
        name: "Ism",
        email: "Email",
        password: "Parol",
        phone: "Telefon",
        submitLogin: "Kirish",
        submitRegister: "Hisob yaratish"
      },
      orders: {
        title: "Buyurtmalarim",
        noOrders: "Hali buyurtmalar yo'q",
        status: "Holat",
        created: "Yaratilgan"
      },
      status: {
        pending: "Yangi",
        confirmed: "Tasdiqlandi",
        packed: "Yig'ildi",
        on_the_way: "Yo'lda",
        delivered: "Yetkazildi",
        cancelled: "Bekor qilindi"
      }
    }
  },
  en: {
    translation: {
      brand: "Green Basket",
      nav: {
        home: "Home",
        cart: "Cart",
        orders: "My orders",
        login: "Login",
        register: "Register",
        logout: "Logout"
      },
      common: {
        search: "Search",
        category: "Category",
        all: "All",
        loading: "Loading...",
        save: "Save",
        checkout: "Checkout",
        addToCart: "Add to cart",
        empty: "Empty",
        total: "Total",
        qty: "Qty"
      },
      home: {
        title: "Fresh groceries with delivery",
        subtitle: "Order online and get groceries delivered to your door.",
        noProducts: "No products found"
      },
      cart: {
        title: "Cart",
        empty: "Your cart is empty",
        toCheckout: "Proceed to checkout"
      },
      checkout: {
        title: "Delivery checkout",
        authRequired: "Please log in before placing an order.",
        city: "City",
        street: "Street",
        house: "House",
        apartment: "Apartment",
        phone: "Phone",
        payment: "Payment",
        note: "Note",
        cash: "Cash",
        card: "Card",
        submit: "Confirm order",
        success: "Order created successfully"
      },
      auth: {
        loginTitle: "Login",
        registerTitle: "Register",
        name: "Name",
        email: "Email",
        password: "Password",
        phone: "Phone",
        submitLogin: "Login",
        submitRegister: "Create account"
      },
      orders: {
        title: "My orders",
        noOrders: "No orders yet",
        status: "Status",
        created: "Created"
      },
      status: {
        pending: "Pending",
        confirmed: "Confirmed",
        packed: "Packed",
        on_the_way: "On the way",
        delivered: "Delivered",
        cancelled: "Cancelled"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
