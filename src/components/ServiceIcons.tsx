import {
  Award,
  Calendar,
  Check,
  Clock,
  Droplets,
  Eye,
  Gem,
  Headphones,
  Heart,
  Home,
  Leaf,
  Package,
  Search,
  Shield,
  Shirt,
  Sparkles,
  Truck,
  Wind,
} from 'lucide-react'
import type {
  CommitmentItem,
  ExperienceItem,
  ServiceItem,
  ValueItem,
} from '../data/landingData'

export function renderValueIcon(icon: ValueItem['icon']) {
  const props = { size: 15 }
  switch (icon) {
    case 'award':
      return <Award {...props} />
    case 'shield':
      return <Shield {...props} />
    case 'heart':
      return <Heart {...props} />
    case 'leaf':
      return <Leaf {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
  }
}

export function renderServiceIcon(icon: ServiceItem['icon']) {
  const props = { size: 18 }
  switch (icon) {
    case 'shirt':
      return <Shirt {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
    case 'wind':
      return <Wind {...props} />
    case 'gem':
      return <Gem {...props} />
    case 'droplets':
      return <Droplets {...props} />
    case 'home':
      return <Home {...props} />
    case 'shield':
      return <Shield {...props} />
    case 'truck':
      return <Truck {...props} />
  }
}

export function renderExperienceIcon(icon: ExperienceItem['icon']) {
  const props = { size: 15 }
  switch (icon) {
    case 'calendar':
      return <Calendar {...props} />
    case 'search':
      return <Search {...props} />
    case 'droplets':
      return <Droplets {...props} />
    case 'check':
      return <Check {...props} />
    case 'package':
      return <Package {...props} />
    case 'clock':
      return <Clock {...props} />
    case 'headphones':
      return <Headphones {...props} />
  }
}

export function renderCommitmentIcon(icon: CommitmentItem['icon']) {
  const props = { size: 16 }
  switch (icon) {
    case 'heart':
      return <Heart {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
    case 'eye':
      return <Eye {...props} />
    case 'award':
      return <Award {...props} />
    case 'truck':
      return <Truck {...props} />
  }
}

