export function Pagination({
  currentPage,
  lastPage,
  from,
  to,
  total,
  onPageChange,
}: {
  currentPage: number
  lastPage: number
  from?: number | null
  to?: number | null
  total?: number
  onPageChange: (page: number) => void
}) {
  if (lastPage <= 1) return null

  return (
    <div className="px-5 py-3.5 border-t border-[#efece6] flex items-center justify-between text-[12.5px] text-[#4e5460]">
      <span>
        {typeof total === 'number'
          ? `Showing ${from ?? 0}–${to ?? 0} of ${total}`
          : `Page ${currentPage} of ${lastPage}`}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          className="px-3 py-1 rounded border border-[#e8e4dc] bg-white disabled:opacity-40 cursor-pointer"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={currentPage >= lastPage}
          onClick={() => onPageChange(currentPage + 1)}
          className="px-3 py-1 rounded border border-[#e8e4dc] bg-white disabled:opacity-40 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  )
}

