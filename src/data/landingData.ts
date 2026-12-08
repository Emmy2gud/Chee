import heroImg from '../assets/hero-garment-care.jpg'
import aboutImg from '../assets/about-craftsmanship.jpg'
import pressingImg from '../assets/service-pressing.jpg'
import packagingImg from '../assets/service-packaging.jpg'
import deliveryImg from '../assets/delivery-concierge.jpg'

export interface ServiceProcessStep {
  step: string
  title: string
  description: string
}

export interface ServiceItem {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  careNote: string
  idealFor: [string, string, string]
  processSteps: ServiceProcessStep[]
  image: string
  imageAlt: string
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
    slug: 'custom-laundry-service',
    title: 'Custom Laundry Service',
    description:
      'Everyday garments washed, conditioned, and neatly folded or hung according to your personal preferences.',
    longDescription:
      'Designed for the pieces you rely on every day, our Custom Laundry Service pairs gentle, color-sorted washing with calibrated drying and crisp finishing. Tell us whether you prefer shirts hung or folded, light starch or none—every batch is prepared to your exact routine.',
    careNote:
      'Every load is washed separately by client—never mixed—using hypoallergenic, fabric-preserving detergents and temperature-controlled rinses.',
    idealFor: ['Everyday Dress Shirts', 'Casual Knitwear & Tees', 'Chinos, Denim & Loungewear'],
    processSteps: [
      { step: '01', title: 'Sort & Inspect', description: 'Separated by color, weight, and care label.' },
      { step: '02', title: 'Gentle Wash', description: 'Calibrated water temp with mild botanical detergents.' },
      { step: '03', title: 'Soft Dry', description: 'Low-heat tumble or air-dry to prevent shrinkage.' },
      { step: '04', title: 'Press or Fold', description: 'Hung on wooden hangers or folded to crisp lines.' },
      { step: '05', title: 'Curated Pack', description: 'Wrapped neatly and ready for your wardrobe.' },
    ],
    image: heroImg,
    imageAlt: 'Crisp tailored shirts hanging neatly in Chee garment care studio',
    icon: 'shirt',
  },
  {
    id: 'dry-cleaning',
    slug: 'specialized-dry-cleaning',
    title: 'Specialized Dry Cleaning',
    description:
      'Gentle solvent-based cleaning tailored for structured tailoring, wool, silk, and delicate blends.',
    longDescription:
      'Structured suiting, fine woolens, and delicate silk linings require cleaning without water agitation. Our Specialized Dry Cleaning lifts oils, odors, and surface soil while preserving internal canvas, shoulder structure, and natural luster.',
    careNote:
      'Buttons, trims, and delicate hardware are shielded prior to cleaning, and every garment undergoes a multi-point finish inspection.',
    idealFor: ['Tailored Suits & Blazers', 'Silk Blouses & Dresses', 'Cashmere & Wool Coats'],
    processSteps: [
      { step: '01', title: 'Trim Protection', description: 'Delicate buttons and clasps are covered or removed.' },
      { step: '02', title: 'Spot Treatment', description: 'Targeted pre-spotting for collars, cuffs, and marks.' },
      { step: '03', title: 'Solvent Bath', description: 'Gentle, odor-free dry cleaning cycle.' },
      { step: '04', title: 'Steam Finish', description: 'Hand-steamed to restore natural drape and structure.' },
      { step: '05', title: 'Breathable Cover', description: 'Returned in protective, breathable garment bags.' },
    ],
    image: aboutImg,
    imageAlt: 'Garment specialist inspecting a tailored cashmere coat',
    icon: 'sparkles',
  },
  {
    id: 'precision-pressing',
    slug: 'couture-precision-pressing',
    title: 'Couture & Precision Pressing',
    description:
      'Hand-finished steaming and crisp pressing that restores sharp silhouettes without scorching fibers.',
    longDescription:
      'Proper pressing is what separates a clean garment from an unforgettable one. Using calibrated steam pressures and padded tailoring forms, our finishers smooth every seam, collar roll, and trouser crease without leaving shine marks.',
    careNote:
      'Ideal for garments that are already clean but need editorial-grade steaming before travel, meetings, or formal occasions.',
    idealFor: ['Pleated Trousers & Skirts', 'Crisp Collared Shirting', 'Eveningwear & Formal Gowns'],
    processSteps: [
      { step: '01', title: 'Fiber Check', description: 'Heat and steam levels matched to fabric sensitivity.' },
      { step: '02', title: 'Form Shaping', description: 'Shoulders and lapels shaped on padded bucks.' },
      { step: '03', title: 'Detail Pressing', description: 'Collars, cuffs, and plackets pressed with precision.' },
      { step: '04', title: 'Cool Set', description: 'Garments rest on hangers to lock in crisp lines.' },
      { step: '05', title: 'Final Check', description: 'Inspected under studio light for zero creases.' },
    ],
    image: pressingImg,
    imageAlt: 'Artisan hand-steaming a tailored lapel and shirt',
    icon: 'wind',
  },
  {
    id: 'delicate-bespoke',
    slug: 'delicate-bespoke-garment-care',
    title: 'Delicate & Bespoke Garment Care',
    description:
      'Dedicated treatment for heirloom pieces, embroidered fabrics, eveningwear, and luxury knitwear.',
    longDescription:
      'Beading, lace, hand-embroidery, and fine cashmere demand unhurried, one-on-one attention. Our specialists clean and finish bespoke garments by hand or in ultra-gentle micro-cycles tailored to each piece.',
    careNote:
      'Includes complimentary minor thread securing and acid-free tissue layering for delicate folds and sleeves.',
    idealFor: ['Beaded & Lace Eveningwear', 'Hand-Embroidered Pieces', 'Fine Cashmere & Alpaca'],
    processSteps: [
      { step: '01', title: 'Detailed Audit', description: 'Documenting beadwork, seams, and delicate trims.' },
      { step: '02', title: 'Hand Immersion', description: 'Gentle hand-cleaning or micro-mesh protection.' },
      { step: '03', title: 'Flat Conditioning', description: 'Reshaped flat on breathable mesh racks.' },
      { step: '04', title: 'Soft Steam', description: 'Low-moisture steam to relax fibers safely.' },
      { step: '05', title: 'Archival Wrap', description: 'Layered with acid-free tissue paper.' },
    ],
    image: packagingImg,
    imageAlt: 'Delicate garments wrapped in breathable cream cotton covers',
    icon: 'gem',
  },
  {
    id: 'stain-removal',
    slug: 'professional-stain-removal',
    title: 'Professional Stain Removal',
    description:
      'Targeted pre-treatment and fabric-safe chemistry to lift stubborn marks while preserving color.',
    longDescription:
      'From espresso and red wine to ink, oil, and makeup, different stains require distinct chemistry. Our spotting specialists identify both the stain source and dye stability before applying gentle, targeted treatments.',
    careNote:
      'Please avoid rubbing or heat-drying stained garments before pickup—let us know what caused the mark in your booking notes for the best result.',
    idealFor: ['Oil, Grease & Ink Marks', 'Wine, Coffee & Tea Spills', 'Collar & Cuff Brightening'],
    processSteps: [
      { step: '01', title: 'Stain Mapping', description: 'Identifying stain type and fabric dye stability.' },
      { step: '02', title: 'Spot Test', description: 'Testing solution on an inconspicuous inner seam.' },
      { step: '03', title: 'Targeted Lift', description: 'Ultrasonic or manual spotting without fiber friction.' },
      { step: '04', title: 'Full Rinse', description: 'Neutralizing and cleansing the full garment evenly.' },
      { step: '05', title: 'Daylight Review', description: 'Verified under bright light before finishing.' },
    ],
    image: aboutImg,
    imageAlt: 'Close-up fabric inspection and stain care on a tailoring table',
    icon: 'droplets',
  },
  {
    id: 'bedding-linens',
    slug: 'bedding-linens-home-care',
    title: 'Bedding, Linens & Home Care',
    description:
      'Fresh, hotel-grade laundering and pressing for duvets, fine cotton sheets, curtains, and table linens.',
    longDescription:
      'Bring five-star hospitality home. We launder and press Egyptian cotton sheets, down duvets, pillow shams, and heirloom table linens so your bedroom and dining spaces feel effortlessly crisp and inviting.',
    careNote:
      'Large duvets and comforters are dried in spacious drums with wool dryer balls to restore full loft without clumping.',
    idealFor: ['Fine Sheets & Pillowcases', 'Down Duvets & Throws', 'Tablecloths & Drapery'],
    processSteps: [
      { step: '01', title: 'Weave Check', description: 'Assessing thread count, embroidery, and fill.' },
      { step: '02', title: 'Deep Cleanse', description: 'Large-capacity gentle wash for thorough rinsing.' },
      { step: '03', title: 'Loft Drying', description: 'Controlled drying to keep down and cotton airy.' },
      { step: '04', title: 'Rotary Press', description: 'Crisp, hotel-smooth pressing for flat linens.' },
      { step: '05', title: 'Ribbon Bundle', description: 'Folded cleanly in breathable dust bags.' },
    ],
    image: packagingImg,
    imageAlt: 'Crisp folded home linens in breathable cream cotton bags',
    icon: 'home',
  },
  {
    id: 'restoration-preservation',
    slug: 'restoration-garment-preservation',
    title: 'Restoration & Garment Preservation',
    description:
      'Protective finishing, minor repairs, and breathable archival packaging for seasonal or keepsake pieces.',
    longDescription:
      'Whether storing winter woolens for the season or preserving a milestone gown, our Restoration & Preservation service removes invisible sugars and oils that yellow fabrics over time, then seals them in breathable archival storage.',
    careNote:
      'Includes loose button reinforcement, minor seam mending, and cedar-scented breathable garment storage.',
    idealFor: ['Bridal & Milestone Gowns', 'Seasonal Coat Storage', 'Vintage & Heirloom Textiles'],
    processSteps: [
      { step: '01', title: 'Condition Audit', description: 'Checking seams, hems, and hidden oxidation.' },
      { step: '02', title: 'Deep Neutralize', description: 'Removing invisible residues that cause yellowing.' },
      { step: '03', title: 'Minor Repairs', description: 'Securing loose threads, hooks, and buttons.' },
      { step: '04', title: 'Acid-Free Fold', description: 'Cushioned folds to prevent permanent creasing.' },
      { step: '05', title: 'Archival Box', description: 'Stored in breathable, UV-safe preservation covers.' },
    ],
    image: heroImg,
    imageAlt: 'Preserved tailored garments hanging in Chee studio',
    icon: 'shield',
  },
  {
    id: 'pickup-delivery',
    slug: 'pickup-and-delivery',
    title: 'Pickup & Delivery',
    description:
      'Scheduled doorstep collection and return designed around your calendar for effortless convenience.',
    longDescription:
      'Our white-glove concierge drivers collect and return your garments right at your doorstep in morning, afternoon, or evening windows—complete with real-time updates so garment care fits seamlessly into your week.',
    careNote:
      'Same-day pickup is available for requests placed before 11:00 AM, with contactless doorstep drop-off available on request.',
    idealFor: ['Recurring Weekly Refresh', 'Busy Household Schedules', 'Pre-Trip Wardrobe Prep'],
    processSteps: [
      { step: '01', title: 'Book Online', description: 'Choose your date and preferred 4-hour window.' },
      { step: '02', title: 'Doorstep Collect', description: 'Concierge driver tags and logs every item.' },
      { step: '03', title: 'Studio Care', description: 'Cleaned, pressed, and inspected in our studio.' },
      { step: '04', title: 'Live Update', description: 'Notified via WhatsApp or email before return.' },
      { step: '05', title: 'Doorstep Return', description: 'Delivered fresh on hangers or neatly folded.' },
    ],
    image: deliveryImg,
    imageAlt: 'Garment bags resting on an entryway bench ready for doorstep delivery',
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
