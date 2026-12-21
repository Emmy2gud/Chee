import { useState } from 'react'
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react'
import { TIME_WINDOWS } from '../data/landingData'
import { usePublicServices } from '../hooks/usePublicServices'
import { useSettings } from '../context/SettingsContext'
import { ApiError } from '../lib/api'
import { publicApi } from '../lib/endpoints'

export interface PickupBooking {
  reference: string
  status?: string
  fullName: string
  phone: string
  email: string
  serviceType: string
  pickupAddress: string
  preferredDate: string
  preferredTime: string
  notes: string
  submittedAt: string
}

interface FormErrors {
  fullName?: string
  phone?: string
  email?: string
  serviceType?: string
  pickupAddress?: string
  preferredDate?: string
  preferredTime?: string
  general?: string
}

const TODAY_ISO = new Date().toISOString().split('T')[0]

export function PickupForm({
  selectedService,
  onServiceChange,
}: {
  selectedService: string
  onServiceChange: (service: string) => void
}) {
  const { services } = usePublicServices()
  const { settings } = useSettings()

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [pickupAddress, setPickupAddress] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState<PickupBooking | null>(null)

  const matchedService = services.find(
    (s) =>
      s.title === selectedService ||
      s.slug === selectedService ||
      String(s.numericId) === selectedService,
  )

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (!fullName.trim()) next.fullName = 'Please enter your full name.'
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.'
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!selectedService || !matchedService) {
      next.serviceType = 'Please select a service type.'
    }
    if (!pickupAddress.trim()) next.pickupAddress = 'Please enter your pickup address.'
    if (!preferredDate) next.preferredDate = 'Please choose a preferred pickup date.'
    if (!preferredTime) next.preferredTime = 'Please select a preferred time window.'
    return next
  }

  function clearError(field: keyof FormErrors) {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (!matchedService?.numericId) {
      setErrors({ serviceType: 'Please select a valid service.' })
      return
    }

    setIsSubmitting(true)
    setErrors({})

    try {
      const res = await publicApi.createPickupRequest({
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() ? email.trim() : null,
        address: pickupAddress.trim(),
        pickup_date: preferredDate,
        time_slot: preferredTime,
        service_id: matchedService.numericId,
        notes: notes.trim() ? notes.trim() : null,
      })

      setConfirmedBooking({
        reference: res.data.reference,
        status: res.data.status,
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        serviceType: matchedService.title,
        pickupAddress: pickupAddress.trim(),
        preferredDate,
        preferredTime,
        notes: notes.trim(),
        submittedAt: new Date().toISOString(),
      })
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        const next: FormErrors = {}
        if (err.errors.full_name?.[0]) next.fullName = err.errors.full_name[0]
        if (err.errors.phone?.[0]) next.phone = err.errors.phone[0]
        if (err.errors.email?.[0]) next.email = err.errors.email[0]
        if (err.errors.service_id?.[0]) next.serviceType = err.errors.service_id[0]
        if (err.errors.address?.[0]) next.pickupAddress = err.errors.address[0]
        if (err.errors.pickup_date?.[0]) next.preferredDate = err.errors.pickup_date[0]
        if (err.errors.time_slot?.[0]) next.preferredTime = err.errors.time_slot[0]
        if (Object.keys(next).length === 0) {
          next.general = err.message
        }
        setErrors(next)
      } else {
        setErrors({
          general:
            err instanceof Error
              ? err.message
              : 'Unable to submit pickup request right now. Please try again or book via WhatsApp.',
        })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleWhatsAppBooking() {
    const whatsappNumber = String(settings.whatsapp || '2349075281203').replace(/\D/g, '')
    const lines = [
      'Hello Chee Garment Care, I would like to book a pickup:',
      fullName ? `Name: ${fullName}` : null,
      phone ? `Phone: ${phone}` : null,
      matchedService ? `Service: ${matchedService.title}` : selectedService ? `Service: ${selectedService}` : null,
      pickupAddress ? `Address: ${pickupAddress}` : null,
      preferredDate ? `Date: ${preferredDate}` : null,
      preferredTime ? `Time Window: ${preferredTime}` : null,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean)

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function handleReset() {
    setConfirmedBooking(null)
    setFullName('')
    setPhone('')
    setEmail('')
    onServiceChange('')
    setPickupAddress('')
    setPreferredDate('')
    setPreferredTime('')
    setNotes('')
    setErrors({})
  }

  if (confirmedBooking) {
    return (
      <div className="booking-card" role="status" aria-live="polite">
        <div className="confirmation-box">
          <div className="confirmation-icon">
            <CheckCircle2 size={28} />
          </div>
          <h3>Pickup Request Confirmed</h3>
          <span className="confirmation-ref">Reference: {confirmedBooking.reference}</span>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            Thank you, {confirmedBooking.fullName}. Our concierge team has received your request
            and will confirm your pickup window shortly.
          </p>

          <div className="confirmation-summary">
            <div>
              <div className="summary-label">Service</div>
              <div className="summary-value">{confirmedBooking.serviceType}</div>
            </div>
            <div>
              <div className="summary-label">Date &amp; Window</div>
              <div className="summary-value">
                {confirmedBooking.preferredDate} · {confirmedBooking.preferredTime}
              </div>
            </div>
            <div>
              <div className="summary-label">Contact</div>
              <div className="summary-value">
                {confirmedBooking.phone}
                {confirmedBooking.email ? ` · ${confirmedBooking.email}` : ''}
              </div>
            </div>
            <div>
              <div className="summary-label">Pickup Address</div>
              <div className="summary-value">{confirmedBooking.pickupAddress}</div>
            </div>
            {confirmedBooking.notes && (
              <div style={{ gridColumn: '1 / -1' }}>
                <div className="summary-label">Special Instructions</div>
                <div className="summary-value">{confirmedBooking.notes}</div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={handleReset}>
              Book Another Pickup
            </button>
            <button
              type="button"
              className="btn btn-whatsapp"
              onClick={handleWhatsAppBooking}
            >
              <MessageCircle size={16} />
              Send Details on WhatsApp
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="booking-card">
      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        {errors.general && (
          <div className="col-span-full rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
            {errors.general}
          </div>
        )}

        <div className="form-group">
          <label className="form-label" htmlFor="fullName">
            Full Name<span className="required">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className={`form-input ${errors.fullName ? 'has-error' : ''}`}
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value)
              clearError('fullName')
            }}
            required
          />
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="phone">
            Phone / WhatsApp Number<span className="required">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`form-input ${errors.phone ? 'has-error' : ''}`}
            placeholder="+234 700 000 0000"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              clearError('phone')
            }}
            required
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'has-error' : ''}`}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              clearError('email')
            }}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="serviceType">
            Service Type<span className="required">*</span>
          </label>
          <select
            id="serviceType"
            name="serviceType"
            className={`form-select ${errors.serviceType ? 'has-error' : ''}`}
            value={matchedService?.title ?? selectedService}
            onChange={(e) => {
              onServiceChange(e.target.value)
              clearError('serviceType')
            }}
            required
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.serviceType && <span className="field-error">{errors.serviceType}</span>}
        </div>

        <div className="form-group form-group-full">
          <label className="form-label" htmlFor="pickupAddress">
            Pickup Address<span className="required">*</span>
          </label>
          <input
            id="pickupAddress"
            name="pickupAddress"
            type="text"
            className={`form-input ${errors.pickupAddress ? 'has-error' : ''}`}
            placeholder="Street address, apartment/suite, and neighborhood"
            value={pickupAddress}
            onChange={(e) => {
              setPickupAddress(e.target.value)
              clearError('pickupAddress')
            }}
            required
          />
          {errors.pickupAddress && <span className="field-error">{errors.pickupAddress}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="preferredDate">
            Preferred Date<span className="required">*</span>
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            min={TODAY_ISO}
            className={`form-input ${errors.preferredDate ? 'has-error' : ''}`}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value)
              clearError('preferredDate')
            }}
            required
          />
          {errors.preferredDate && <span className="field-error">{errors.preferredDate}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="preferredTime">
            Preferred Time<span className="required">*</span>
          </label>
          <select
            id="preferredTime"
            name="preferredTime"
            className={`form-select ${errors.preferredTime ? 'has-error' : ''}`}
            value={preferredTime}
            onChange={(e) => {
              setPreferredTime(e.target.value)
              clearError('preferredTime')
            }}
            required
          >
            <option value="">Select a time window</option>
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && <span className="field-error">{errors.preferredTime}</span>}
        </div>

        <div className="form-group form-group-full">
          <label className="form-label" htmlFor="notes">
            Special Instructions / Garment Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            className="form-textarea"
            placeholder="Share delicate fabric details, stain locations, gate codes, or folding preferences..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="col-span-full flex flex-col sm:flex-row gap-3 mt-1.5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#775a19] hover:bg-[#624913] text-white font-medium text-sm rounded-sm px-6 py-3 cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Submitting Request...
              </>
            ) : (
              'Submit Pickup Request'
            )}
          </button>
          <button
            type="button"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-medium text-sm rounded-sm px-6 py-3 cursor-pointer transition-colors"
            onClick={handleWhatsAppBooking}
          >
            <MessageCircle size={16} />
            Book via WhatsApp
          </button>
        </div>

        <p className="form-helper">
          We respect your privacy. Your details are only used to coordinate your pickup.
        </p>
      </form>
    </div>
  )
}
