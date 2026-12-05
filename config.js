// Shop settings. Edit this file, no other code needs to change.
window.PO_CONFIG = {
  brand: 'Pelangi Orchid',
  whatsapp: '6281996292978',      // country code + number, digits only
  currency: 'IDR',                // prices in products.js use this currency
  invoicePrefix: 'PO',

  // Payment methods shown on the invoice. Empty list = invoice says
  // "payment details will be sent on WhatsApp".
  // Example bank entry (remove the // to use):
  payments: [
    // { name: 'Bank BCA', account: '1234567890', holder: 'Reni Permata' },
    // { name: 'DANA / GoPay / OVO', account: '0819-9629-2978', holder: 'Reni Permata' },
  ],

  // Optional payment link (Stripe, PayPal.me, Xendit, etc.) for international cards.
  // Shown as a button on the invoice when filled in.
  paymentLink: ''
};
