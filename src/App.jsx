import { useState } from "react";
import "./Form.css";

function App() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const age = form.age.value.trim();
    const level = form.level.value.trim();

    if (!name || !phone || !age || !level) {
      alert("Barcha maydonlarni to‘ldiring!");
      setLoading(false);
      return;
    }

    const message =
      `🆕 Yangi lead!

👤 Ism: ${name}
📞 Telefon: ${phone}
🎂 Yosh: ${age}
📊 Daraja: ${level}`;

    try {
      const res = await fetch(
        "https://api.telegram.org/bot8306939130:AAGwsUnyQLuJZ0P6CPTGIaxaWhv9Z5kE0L8/sendMessage",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: "-1003485570560",
            text: message,
          }),
        }
      );

      const result = await res.json();

      if (!result.ok) {
        console.error(result);
        alert("Telegram xatolik berdi ❌");
      } else {
        alert("Ma'lumot yuborildi ✅");
        form.reset();
      }

    } catch (err) {
      console.error(err);
      alert("Internet yoki server xatolik ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <form className="form" onSubmit={handleSubmit}>
        {/* FORM HEADER */}
        <div className="form-header">
          <div className="form-accent"></div>

          <h1>Ro'yhatdan o'tish uchun formani to'ldiring</h1>

          <div className="email-row">
            <span className="email">example@gmail.com</span>
            <a href="#">Сменить аккаунт</a>
          </div>

          <div className="private-note">
            <span className="icon">✉️</span>
            <span>Не будет видно получателю</span>
          </div>

          <div className="required-note">
            *Обязательный вопрос
          </div>
        </div>

        <div className="field">
          <label>Ism-familiya *</label>
          <input name="name" required />
        </div>

        <div className="field">
          <label>Telefon raqam *</label>
          <input name="phone" required />
        </div>

        <div className="field">
          <label>Yoshingiz nechida? *</label>
          <input name="age" required />
        </div>

        <div className="field">
          <label>Darajangiz qanaqa *</label>
          <input name="level" required />
        </div>

        <div className="form-actions">
          <button className="submit-btn" disabled={loading}>
            {loading ? "Yuborilmoqda..." : "Отправить"}
          </button>
        </div>
        {/* FOOTER */}
        <div className="form-footer">
          <p>
            Никогда не используйте формы Google для передачи паролей.
          </p>

          <p>
            Компания Google не имеет никакого отношения к этому контенту —
            <a href="#"> Связаться с владельцем формы </a> —
            <a href="#"> Условия использования </a> —
            <a href="#"> Политика конфиденциальности </a>
          </p>

          <p>
            Эта форма кажется вам подозрительной?
            <a href="#"> Пожаловаться </a>
          </p>

          <div className="google-logo">
            Google Формы
          </div>
        </div>

      </form>
    </div>
  );
}

export default App;
