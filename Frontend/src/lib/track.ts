import { track as vercelTrack } from '@vercel/analytics';

/**
 * Conversion events. Every primary action on the site reports here so the
 * visit → call funnel can be measured (Vercel → Analytics → Events).
 */
export type TrackEvent =
  | 'book_call_click'
  | 'case_study_open'
  | 'contact_submit'
  | 'contact_success'
  | 'email_click'
  | 'live_demo_click';

export const track = (event: TrackEvent, props?: Record<string, string>): void => {
  try {
    vercelTrack(event, props);
  } catch {
    /* analytics must never break the page */
  }
};
