import { useRef } from 'react';

// Accessible 6-digit OTP input: numeric keyboard, auto-advance, backspace nav, paste support.
export default function OtpInput({ value, onChange, disabled = false, label = '6-digit code' }) {
  const refs = useRef([]);
  const digits = Array.from({ length: 6 }, (_, i) => value[i] || '');

  const setAt = (index, nextDigits) => {
    onChange(nextDigits.join('').slice(0, 6));
    if (index >= 0 && index < 6) {
      refs.current[index]?.focus();
    }
  };

  const handleChange = (index, e) => {
    const cleaned = e.target.value.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      onChange(next.join(''));
      return;
    }
    if (cleaned.length > 1) {
      const next = [...digits];
      cleaned.slice(0, 6 - index).split('').forEach((ch, offset) => {
        next[index + offset] = ch;
      });
      setAt(Math.min(index + cleaned.length, 5), next);
      return;
    }
    const next = [...digits];
    next[index] = cleaned;
    setAt(index < 5 ? index + 1 : 5, next);
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = '';
      setAt(index - 1, next);
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      refs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      e.preventDefault();
      refs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    refs.current[Math.min(pasted.length, 5)]?.focus();
  };

  return (
    <div className="otp-group" role="group" aria-label={label} onPaste={handlePaste}>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          className="otp-box"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={6}
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1} of 6`}
          value={digit}
          disabled={disabled}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
