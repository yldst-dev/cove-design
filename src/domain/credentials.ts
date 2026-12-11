export const PASSWORD_MIN_LENGTH = 8

export type PasswordChangeState = {
  tooShort: boolean
  mismatch: boolean
  canSubmit: boolean
}

export function evaluatePasswordChange(
  nextPassword: string,
  confirmPassword: string,
): PasswordChangeState {
  const tooShort = nextPassword.length > 0 && nextPassword.length < PASSWORD_MIN_LENGTH
  const mismatch = confirmPassword.length > 0 && nextPassword !== confirmPassword
  const canSubmit =
    nextPassword.length >= PASSWORD_MIN_LENGTH &&
    confirmPassword.length > 0 &&
    nextPassword === confirmPassword

  return { tooShort, mismatch, canSubmit }
}

export function validateLoginPassword(password: string): string | null {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return "비밀번호가 올바르지 않습니다. 8자 이상으로 입력해 주세요."
  }
  return null
}
