import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppointmentWhatsAppUrl, createEnquiryWhatsAppUrl, WHATSAPP_NUMBER } from '../src/whatsapp.js';

function messageFrom(url) {
  const link = new URL(url);
  assert.equal(link.protocol, 'https:');
  assert.equal(link.hostname, 'wa.me');
  assert.equal(link.pathname, `/${WHATSAPP_NUMBER}`);
  return link.searchParams.get('text');
}

test('enquiry link contains the complete customer message and encodes special characters', () => {
  const text = messageFrom(createEnquiryWhatsAppUrl({
    name: 'Riya & Co', phone: '+91 9876543210', car_model: 'Swift <VXi>',
    service: 'Automatic washing', message: 'Please call after 5 pm.\nThanks!',
  }));
  assert.match(text, /Name: Riya & Co/);
  assert.match(text, /Mobile: \+91 9876543210/);
  assert.match(text, /Car model: Swift <VXi>/);
  assert.match(text, /Service: Automatic washing/);
  assert.match(text, /Message: Please call after 5 pm\.\nThanks!/);
});

test('appointment link formats date and time deterministically', () => {
  const text = messageFrom(createAppointmentWhatsAppUrl({
    name: 'Test Customer', phone: '9876543210', car_brand: 'Maruti Suzuki', car_model: 'Swift',
    service: 'Detailing', preferred_date: '2026-12-10', preferred_time: '14:30', message: 'Confirm availability.',
  }));
  assert.match(text, /Car brand: Maruti Suzuki/);
  assert.match(text, /Preferred date: 10 December 2026/);
  assert.match(text, /Preferred time: 2:30 pm/);
  assert.match(text, /Message: Confirm availability\./);
});

test('appointment formatter rejects impossible date and time values', () => {
  const base = { name: 'A', phone: '9876543210', car_brand: 'X', car_model: 'Y', service: 'Z', message: 'M', preferred_date: '2026-02-31', preferred_time: '14:30' };
  assert.throws(() => createAppointmentWhatsAppUrl(base), RangeError);
  assert.throws(() => createAppointmentWhatsAppUrl({ ...base, preferred_date: '2026-12-10', preferred_time: '25:70' }), RangeError);
});
