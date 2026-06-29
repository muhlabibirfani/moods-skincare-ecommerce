export const integrations = {
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID,
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  },
  payment: {
    provider: process.env.PAYMENT_PROVIDER || 'midtrans',
    serverKey: process.env.PAYMENT_SERVER_KEY,
    clientKey: process.env.NEXT_PUBLIC_PAYMENT_CLIENT_KEY,
  },
  shipping: {
    provider: process.env.SHIPPING_PROVIDER || 'rajaongkir',
    apiKey: process.env.SHIPPING_API_KEY,
  },
  email: {
    provider: process.env.EMAIL_PROVIDER || 'resend',
    apiKey: process.env.EMAIL_API_KEY,
    from: process.env.EMAIL_FROM,
  },
};

export function getIntegrationReadiness() {
  return {
    analytics: Boolean(integrations.analytics.ga4Id || integrations.analytics.metaPixelId),
    payment: Boolean(integrations.payment.serverKey && integrations.payment.clientKey),
    shipping: Boolean(integrations.shipping.apiKey),
    email: Boolean(integrations.email.apiKey && integrations.email.from),
  };
}
