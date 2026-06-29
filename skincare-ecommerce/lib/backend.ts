import { publicProducts } from '@/lib/data';
import { orderSchema } from '@/lib/api-schemas';
import { formatCurrency } from '@/lib/utils';

export function createOrder(input: unknown) {
  const payload = orderSchema.parse(input);

  const lineItems = payload.items.map((item) => {
    const product = publicProducts.find((candidate) => candidate.id === item.productId);

    if (!product) {
      throw new Error(`Produk ${item.productId} tidak tersedia.`);
    }

    if (product.stock < item.quantity) {
      throw new Error(`Stok ${product.name} tidak mencukupi.`);
    }

    return {
      productId: product.id,
      name: product.name,
      quantity: item.quantity,
      unitPrice: product.price,
      subtotal: product.price * item.quantity,
    };
  });

  const subtotal = lineItems.reduce((total, item) => total + item.subtotal, 0);
  const shippingBase = payload.shippingCost ?? (payload.shippingMethod === 'express' ? 100000 : 50000);
  const shippingTotal = subtotal >= 500000 ? 0 : shippingBase;
  const grandTotal = subtotal + shippingTotal;
  const orderNumber = `MDS-${Date.now().toString().slice(-8)}`;

  return {
    orderNumber,
    status: payload.paymentMethod === 'cod' ? 'processing' : 'awaiting_payment',
    customer: payload.customer,
    shippingAddress: payload.shippingAddress,
    shippingMethod: payload.shippingMethod,
    paymentMethod: payload.paymentMethod,
    items: lineItems,
    totals: {
      subtotal,
      shipping: shippingTotal,
      grandTotal,
      grandTotalFormatted: formatCurrency(grandTotal),
    },
    createdAt: new Date().toISOString(),
  };
}

export type CreatedOrder = ReturnType<typeof createOrder>;

export function getMidtransConfig() {
  const isProduction = process.env.MIDTRANS_IS_PRODUCTION === 'true';

  return {
    isProduction,
    serverKey: process.env.MIDTRANS_SERVER_KEY || process.env.PAYMENT_SERVER_KEY || '',
    clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || process.env.NEXT_PUBLIC_PAYMENT_CLIENT_KEY || '',
    snapEndpoint: isProduction
      ? 'https://app.midtrans.com/snap/v1/transactions'
      : 'https://app.sandbox.midtrans.com/snap/v1/transactions',
  };
}

export function toMidtransPayload(order: CreatedOrder) {
  const itemDetails = order.items.map((item) => ({
    id: item.productId,
    price: item.unitPrice,
    quantity: item.quantity,
    name: item.name.slice(0, 50),
  }));

  if (order.totals.shipping > 0) {
    itemDetails.push({
      id: 'shipping',
      price: order.totals.shipping,
      quantity: 1,
      name: 'Ongkos Kirim',
    });
  }

  return {
    transaction_details: {
      order_id: order.orderNumber,
      gross_amount: order.totals.grandTotal,
    },
    item_details: itemDetails,
    customer_details: {
      first_name: order.customer.firstName,
      last_name: order.customer.lastName,
      email: order.customer.email,
      phone: order.customer.phone,
      shipping_address: {
        first_name: order.customer.firstName,
        last_name: order.customer.lastName,
        phone: order.customer.phone,
        address: order.shippingAddress.address,
        city: order.shippingAddress.city,
        postal_code: order.shippingAddress.postalCode,
        country_code: 'IDN',
      },
    },
    credit_card: {
      secure: true,
    },
    callbacks: {
      finish: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/order-confirmation`,
    },
  };
}
