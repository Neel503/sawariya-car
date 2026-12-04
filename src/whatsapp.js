export const WHATSAPP_NUMBER = '919929937260';

const value = (input) => String(input ?? '').trim();
const whatsappUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export function createEnquiryWhatsAppUrl(data) {
  return whatsappUrl([
    `New enquiry — SAWARIYA CAR SERVICE HUB`,
    `Name: ${value(data.name)}`,
    `Mobile: ${value(data.phone)}`,
    `Car model: ${value(data.car_model)}`,
    `Service: ${value(data.service)}`,
    `Message: ${value(data.message)}`,
  ].join('\n'));
}

function formatDate(dateValue) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value(dateValue));
  if (!match) throw new RangeError('Enter a valid appointment date.');
  const [, year, month, day] = match.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new RangeError('Enter a valid appointment date.');
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(date);
}

function formatTime(timeValue) {
  const match = /^(\d{2}):(\d{2})$/.exec(value(timeValue));
  if (!match) throw new RangeError('Enter a valid appointment time.');
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) throw new RangeError('Enter a valid appointment time.');
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'pm' : 'am'}`;
}

export function createAppointmentWhatsAppUrl(data) {
  return whatsappUrl([
    `Appointment request — SAWARIYA CAR SERVICE HUB`,
    `Name: ${value(data.name)}`,
    `Mobile: ${value(data.phone)}`,
    `Car brand: ${value(data.car_brand)}`,
    `Car model: ${value(data.car_model)}`,
    `Service: ${value(data.service)}`,
    `Preferred date: ${formatDate(data.preferred_date)}`,
    `Preferred time: ${formatTime(data.preferred_time)}`,
    `Message: ${value(data.message)}`,
  ].join('\n'));
}
