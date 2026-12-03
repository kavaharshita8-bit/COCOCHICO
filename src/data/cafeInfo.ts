export const CAFE_INFO = {
  name: 'COCOCHICO CAFÉ',
  shortName: 'COCOCHICO',
  city: 'Bhavnagar, Gujarat',
  address:
    'Himalaya Mall Road, near Sarovar Portico, ISCON Mega City, Vidhyanagar, Bhavnagar, Gujarat 364002',
  phoneDisplay: '+91 91736 06783',
  phoneHref: 'tel:+919173606783',
  whatsappNumber: '919173606783',
  openingHoursPlaceholder: 'Opening hours to be confirmed by owner',
  instagramHandlePlaceholder: '@cocochicocafe (Handle to be verified)',
  instagramUrlPlaceholder: '#contact',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=COCOCHICO+Cafe+Himalaya+Mall+Road+near+Sarovar+Portico+ISCON+Mega+City+Vidhyanagar+Bhavnagar+Gujarat+364002',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Himalaya+Mall+Road+near+Sarovar+Portico+ISCON+Mega+City+Vidhyanagar+Bhavnagar+Gujarat+364002&output=embed',
} as const;

export interface WhyFeature {
  number: string;
  title: string;
  description: string;
}

export const WHY_COCOCHICO_FEATURES: WhyFeature[] = [
  {
    number: '01',
    title: 'Premium Coffee',
    description:
      'From classic hot espresso pours and velvet cappuccinos to citrus tonic cold brews, every cup at COCOCHICO is dialed in for balance and aroma.',
  },
  {
    number: '02',
    title: 'Delicious Food',
    description:
      'Stone-baked pizzas, fresh sourdough & croissant sandwiches, nourishing rice bowls, crisp waffles, and small-batch breads.',
  },
  {
    number: '03',
    title: 'Authentic Atmosphere',
    description:
      'Illuminated signage, warm stone textures, glass entrance light, and cozy counter hospitality in Vidhyanagar.',
  },
  {
    number: '04',
    title: 'Memorable Experiences',
    description:
      'Whether catching up over a Biscoff thick shake, visiting COCOCHICO ON WHEELS, or relaxing indoors, every moment feels special.',
  },
];

export interface CartOrderLine {
  name: string;
  quantity: number;
  price: number | null;
}

export function buildWhatsAppOrderUrl(params: {
  items: CartOrderLine[];
  verifiedSubtotal: number;
  hasUnpricedItems: boolean;
  customerName?: string;
  orderType: 'Dine-In' | 'Takeaway';
  notes?: string;
}): string {
  const lines: string[] = [
    'Hello COCOCHICO CAFÉ! I would like to place an order:',
    '',
  ];

  params.items.forEach((item) => {
    const priceLabel =
      item.price !== null ? `₹${item.price * item.quantity}` : 'Price to be confirmed';
    lines.push(`• ${item.quantity}x ${item.name} (${priceLabel})`);
  });

  lines.push('');
  lines.push(
    `Estimated Verified Total: ₹${params.verifiedSubtotal}${
      params.hasUnpricedItems ? ' (+ items pending price confirmation)' : ''
    }`,
  );
  lines.push(`Order Type: ${params.orderType}`);

  if (params.customerName?.trim()) {
    lines.push(`Name: ${params.customerName.trim()}`);
  }
  if (params.notes?.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }

  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppReservationUrl(params: {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequest?: string;
}): string {
  const lines = [
    'Hello COCOCHICO CAFÉ! I would like to reserve a table:',
    '',
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Date: ${params.date}`,
    `Time: ${params.time}`,
    `Guests: ${params.guests}`,
  ];
  if (params.specialRequest?.trim()) {
    lines.push(`Special Request: ${params.specialRequest.trim()}`);
  }
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
