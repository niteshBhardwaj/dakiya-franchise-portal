import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SCAN_CODES } from '@/lib/constants'

interface ScanCodeSelectorProps {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
}

export function ScanCodeSelector({ value, onValueChange, placeholder = 'Select scan code' }: ScanCodeSelectorProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {SCAN_CODES.map((code) => (
          <SelectItem key={code} value={code}>
            {code.replace(/_/g, ' ')}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
