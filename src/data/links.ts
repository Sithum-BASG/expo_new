export const CAREER_FAIR_REGISTRATION_URL = 'https://careerfair.exposition.lk/';
export const CAREER_FAIR_OPENING_MESSAGE = 'Career Fair registration will open on December 14.';
export const CAREER_FAIR_NOTICE_EVENT = 'expo:career-fair-notice';

export function handleCareerFairRegisterClick() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(CAREER_FAIR_NOTICE_EVENT));
}
