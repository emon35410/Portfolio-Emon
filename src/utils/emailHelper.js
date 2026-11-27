export const EMAIL_ADDRESS = 'mhhsan341@gmail.com'

/**
 * Global helper to trigger the Email Selector Modal from anywhere in the app
 * @param {string} subject - Pre-filled subject for the email
 */
export const openEmailModal = (subject = 'Inquiry via Portfolio') => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-email-modal', { detail: { subject } }))
  }
}
