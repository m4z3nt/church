import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.FROM_EMAIL ?? "orders@svyata-treba.local";

const resend = apiKey ? new Resend(apiKey) : null;

type OrderSummary = {
  id: string;
  serviceTitle: string;
  monasteryName?: string | null;
  iconName?: string | null;
  names: string[];
  intentionType: "health" | "repose";
  price: number;
};

export async function sendOrderConfirmation(to: string, order: OrderSummary) {
  const intention = order.intentionType === "health" ? "за здоров'я" : "за упокій";
  const html = `
    <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
      <h2 style="color: #a8862f;">Дякуємо за замовлення</h2>
      <p>Ваше замовлення №<strong>${order.id}</strong> прийнято.</p>
      <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
        <tr><td style="padding:6px 0;"><strong>Послуга:</strong></td><td>${order.serviceTitle}</td></tr>
        ${order.monasteryName ? `<tr><td style="padding:6px 0;"><strong>Монастир:</strong></td><td>${order.monasteryName}</td></tr>` : ""}
        ${order.iconName ? `<tr><td style="padding:6px 0;"><strong>Перед іконою:</strong></td><td>${order.iconName}</td></tr>` : ""}
        <tr><td style="padding:6px 0;"><strong>Намір:</strong></td><td>${intention}</td></tr>
        <tr><td style="padding:6px 0;"><strong>Імена:</strong></td><td>${order.names.join(", ")}</td></tr>
        <tr><td style="padding:6px 0;"><strong>Сума:</strong></td><td>${order.price} ₴</td></tr>
      </table>
      <p>Після виконання треби ви отримаєте фото-звіт на цю адресу.</p>
      <p style="color:#7e6420; font-style: italic;">«Господи, помилуй нас і помилуй».</p>
    </div>
  `;

  if (!resend) {
    console.log(`[email stub] to=${to} subject="Замовлення №${order.id}"`);
    return { stubbed: true };
  }

  return resend.emails.send({
    from,
    to,
    subject: `Замовлення №${order.id} — ${order.serviceTitle}`,
    html,
  });
}
