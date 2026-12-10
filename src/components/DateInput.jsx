import { useLayoutEffect, useRef } from 'react'

export default function DateInput ({ label, name, value, onChange }) {
  const inputRef = useRef(null)
  const pendingCaret = useRef(null)

  useLayoutEffect(() => {
    if (pendingCaret.current === null || !inputRef.current) return
    inputRef.current.setSelectionRange(pendingCaret.current, pendingCaret.current)
    pendingCaret.current = null
  })

  function change(event) {
    const input = event.currentTarget
    const digits = input.value.replace(/\D/g, '').slice(0, 8)
    const digitsBeforeCaret = input.value.slice(0, input.selectionStart).replace(/\D/g, '').length
    let formatted = digits
    if (digits.length > 4) formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
    else if (digits.length > 2) formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`

    let caret = 0
    let countedDigits = 0
    while (caret < formatted.length && countedDigits < digitsBeforeCaret) {
      if (/\d/.test(formatted[caret])) countedDigits += 1
      caret += 1
    }
    while (formatted[caret] === '/') caret += 1
    pendingCaret.current = caret
    onChange(formatted)
  }

  return (
    <label>{label}
      <input
        ref={inputRef}
        type='text'
        name={name}
        value={value}
        onChange={change}
        placeholder='dd/mm/yyyy'
        inputMode='numeric'
        maxLength={10}
      />
    </label>
  )
}
