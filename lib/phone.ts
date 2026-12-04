// 9-15 digits; spaces, dashes, brackets and a leading + are allowed,
// so "0712 345 678" and "+254 712 345 678" both pass.
export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return (
    /^\+?[\d\s\-()]+$/.test(value) && digits.length >= 9 && digits.length <= 15
  );
}
