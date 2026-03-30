export type Order = {
  id: string
  city: string
  order_value: number
  risk_score: number
  decision: 'Ship' | 'Hold' | 'Reconfirm' | 'Cancel'
  status: 'pending' | 'verification_pending' | 'approved' | 'cancelled' | 'failed'
  reason?: string | string[]
  reasons?: string[]
  courier_id?: string
  rto_probability?: number
  customer_name?: string
  phone?: string
  notes?: string
  created_at?: string
}