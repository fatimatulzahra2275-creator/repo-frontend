interface ActionButtonsProps {
  status: string
  onApprove: () => void
  onCancel: () => void
  onRetry: () => void
  loading: boolean
}

export default function ActionButtons({ status, onApprove, onCancel, onRetry, loading }: ActionButtonsProps) {
  return (
    <div className="flex gap-4 flex-wrap">
      {status !== 'approved' && status !== 'cancelled' && (
        <button
          onClick={onApprove}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-green-600 disabled:bg-gray-400 text-white font-normal px-4 py-2 rounded-xl transition-all duration-200"
        >
          ✅ Approve Anyway
        </button>
      )}
      
      {status !== 'cancelled' && (
        <button
          onClick={onCancel}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-normal px-4 py-2 rounded-xl transition-all duration-200"
        >
          ❌ Cancel Order
        </button>
      )}
      
      {status === 'failed' && (
        <button
          onClick={onRetry}
          disabled={loading}
          className="inline-flex items-center gap-2 border border-gray-300 text-[#64748B] hover:bg-gray-50 disabled:bg-gray-400 font-normal px-4 py-2 rounded-xl transition-all duration-200"
        >
          🔁 Retry Order
        </button>
      )}
    </div>
  )
}