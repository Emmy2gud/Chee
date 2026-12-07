export interface ServiceItem {
  id: string
  title: string
  description: string
  icon: 'shirt' | 'sparkles' | 'wind' | 'gem' | 'droplets' | 'home' | 'shield' | 'truck'
}

export interface ValueItem {
  title: string
  description: string
  icon: 'award' | 'shield' | 'heart' | 'leaf' | 'sparkles'
}

export interface ExperienceItem {
  title: string
  description: string
  icon: 'calendar' | 'search' | 'droplets' | 'check' | 'package' | 'clock' | 'headphones'
}

export interface CommitmentItem {
  title: string
  description: string
  icon: 'heart' | 'sparkles' | 'eye' | 'award' | 'truck'
}

export const VALUES: ValueItem[] = [
  {
    title: 'Excellence',
    description:
      'Every garment is treated to meticulous standards, from initial inspection to final pressing.',
    icon: 'award',
  },
  {
    title: 'Integrity',
    description:
      'Transparent pricing, honest fabric assessments, and dependable care you can trust.',
    icon: 'shield',
  },
  {
    title: 'Hospitality',
    description:
      'Warm, attentive service that makes every interaction feel effortless and personal.',
    icon: 'heart',
  },
  {
    title: 'Sustainability',
    description:
      'Eco-conscious detergents, gentle processes, and mindful garment longevity.',
    icon: 'leaf',
  },
  {
    title: 'Respect',
    description:
      'Deep reverence for your wardrobe, your time, and the craftsmanship in every stitch.',
    icon: 'sparkles',
  },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-laundry',
    title: 'Custom Laundry Service',
    description:
      'Everyday garments washed, conditioned, and neatly folded or hung according to your personal preferences.',
    icon: 'shirt',
  },
  {
    id: 'dry-cleaning',
    title: 'Specialized Dry Cleaning',
    description:
      'Gentle solvent-based cleaning tailored for structured tailoring, wool, silk, and delicate blends.',
    icon: 'sparkles',
  },
  {
    id: 'precision-pressing',
    title: 'Couture & Precision Pressing',
    description:
      'Hand-finished steaming and crisp pressing that restores sharp silhouettes without scorching fibers.',
    icon: 'wind',
  },
  {
    id: 'delicate-bespoke',
    title: 'Delicate & Bespoke Garment Care',
    description:
      'Dedicated treatment for heirloom pieces, embroidered fabrics, eveningwear, and luxury knitwear.',
    icon: 'gem',
  },
  {
    id: 'stain-removal',
    title: 'Professional Stain Removal',
    description:
      'Targeted pre-treatment and fabric-safe chemistry to lift stubborn marks while preserving color.',
    icon: 'droplets',
  },
  {
    id: 'bedding-linens',
    title: 'Bedding, Linens & Home Care',
    description:
      'Fresh, hotel-grade laundering and pressing for duvets, fine cotton sheets, curtains, and table linens.',
    icon: 'home',
  },
  {
    id: 'restoration-preservation',
    title: 'Restoration & Garment Preservation',
    description:
      'Protective finishing, minor repairs, and breathable archival packaging for seasonal or keepsake pieces.',
    icon: 'shield',
  },
  {
    id: 'pickup-delivery',
    title: 'Pickup & Delivery',
    description:
      'Scheduled doorstep collection and return designed around your calendar for effortless convenience.',
    icon: 'truck',
  },
]

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    title: 'Effortless Booking',
    description: 'Schedule your pickup online or via WhatsApp in under a minute.',
    icon: 'calendar',
  },
  {
    title: 'Fabric Inspection',
    description: 'Each item is checked for care labels, trim, and spots before treatment.',
    icon: 'search',
  },
  {
    title: 'Gentle Cleaning',
    description: 'Calibrated temperatures and fabric-safe solutions protect fiber integrity.',
    icon: 'droplets',
  },
  {
    title: 'Precision Finish',
    description: 'Hand-pressed and steamed so every collar, pleat, and seam sits cleanly.',
    icon: 'check',
  },
  {
    title: 'Careful Packaging',
    description: 'Breathable garment covers and crisp folding keep pieces ready to wear.',
    icon: 'package',
  },
  {
    title: 'Scheduled Delivery',
    description: 'Reliable return windows with timely updates right to your door.',
    icon: 'clock',
  },
  {
    title: 'Dedicated Concierge',
    description:
      'A responsive hospitality team available for special garment notes, urgent turnarounds, and ongoing wardrobe preferences.',
    icon: 'headphones',
  },
]

export const COMMITMENTS: CommitmentItem[] = [
  {
    title: 'Respect',
    description:
      'We treat every garment as an investment, honoring delicate textiles and personal style.',
    icon: 'heart',
  },
  {
    title: 'Care',
    description:
      'Thoughtful, unhurried processes ensure fabrics stay vibrant, soft, and structured.',
    icon: 'sparkles',
  },
  {
    title: 'Clarity',
    description:
      'Clear communication, transparent timelines, and straightforward service expectations.',
    icon: 'eye',
  },
  {
    title: 'Quality Control',
    description:
      'Multi-point inspection before packaging guarantees nothing leaves below standard.',
    icon: 'award',
  },
  {
    title: 'Delivery',
    description:
      'Punctual doorstep collection and return tailored to fit seamlessly into your day.',
    icon: 'truck',
  },
]

export const TIME_WINDOWS = [
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
]

