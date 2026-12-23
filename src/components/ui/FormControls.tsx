import { Search } from 'lucide-react'

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7480]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#fbf9f5] border border-[#e8e4dc] focus:border-[#775a19] focus:outline-none rounded-md pl-8 pr-3 py-2 text-[13px] text-[#1b2333]"
      />
    </div>
  )
}

export function ErrorAlert({ message, className = '' }: { message: string | null; className?: string }) {
  if (!message) return null
  return (
    <div
      role="alert"
      className={`rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] text-rose-700 ${className}`}
    >
      {message}
    </div>
  )
}

