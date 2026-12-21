import { restaurant, timeSlots } from "@/data/restaurant";

const guestOptions = new Set(["1", "2", "3", "4", "5", "6", "7", "8", "8+"]);

type BookingPayload = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  comment: string;
};

function isPhone(value: string) {
  if (!/^[+0-9()\-\s]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 6 && digits.length <= 15;
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function readText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length > maxLength) return null;
  return trimmed;
}

function parseBooking(body: unknown): BookingPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const name = readText(data.name, 80);
  const phone = readText(data.phone, 30);
  const date = readText(data.date, 10);
  const time = readText(data.time, 5);
  const guests = readText(data.guests, 3);
  const comment = data.comment == null ? "" : readText(data.comment, 500);

  if (!name || name.length < 2) return null;
  if (!phone || !isPhone(phone)) return null;
  if (!date || !isValidDate(date)) return null;
  if (!time || !timeSlots.includes(time)) return null;
  if (!guests || !guestOptions.has(guests)) return null;
  if (comment === null) return null;

  return { name, phone, date, time, guests, comment };
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return `${day}.${month}.${year}`;
}

function buildMessage(booking: BookingPayload) {
  const comment = booking.comment || "—";
  return [
    "Новая заявка на стол",
    `Ресторан: ${restaurant.name}`,
    "",
    `Имя: ${booking.name}`,
    `Телефон: ${booking.phone}`,
    `Дата: ${formatDate(booking.date)}`,
    `Время: ${booking.time}`,
    `Гости: ${booking.guests}`,
    `Комментарий: ${comment}`,
  ].join("\n");
}

async function sendTelegram(booking: BookingPayload, token: string, chatId: string) {
  const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildMessage(booking),
    }),
  });

  if (!telegramResponse.ok) return false;

  const result = (await telegramResponse.json()) as { ok?: boolean };
  return Boolean(result.ok);
}

async function sendWeb3Forms(booking: BookingPayload) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return;

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Новая бронь — ${restaurant.name}`,
        from_name: restaurant.name,
        name: booking.name,
        phone: booking.phone,
        date: formatDate(booking.date),
        time: booking.time,
        guests: booking.guests,
        comment: booking.comment || "—",
      }),
    });
  } catch {
    // Web3Forms is a secondary channel. Telegram still decides the response.
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const booking = parseBooking(body);
  if (!booking) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return Response.json({ ok: false }, { status: 500 });
  }

  const [telegramResult] = await Promise.allSettled([
    sendTelegram(booking, token, chatId),
    sendWeb3Forms(booking),
  ]);

  if (telegramResult.status !== "fulfilled" || !telegramResult.value) {
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
