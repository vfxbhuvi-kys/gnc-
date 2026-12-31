import { OTPInput, REGEXP_ONLY_DIGITS } from 'input-otp';
import styles from './OtpField.module.css';

export const OTP_LENGTH = 4;

type OtpFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function OtpField({ label, value, onChange }: OtpFieldProps) {
  return (
    <label className={styles.field}>
      {label}
      <OTPInput
        maxLength={OTP_LENGTH}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={onChange}
        autoComplete="one-time-code"
        render={({ slots }) => (
          <div className={styles.slots}>
            {slots.map((slot, index) => (
              <div key={index} className={styles.slot} data-active={slot.isActive}>
                {slot.char}
              </div>
            ))}
          </div>
        )}
      />
    </label>
  );
}
