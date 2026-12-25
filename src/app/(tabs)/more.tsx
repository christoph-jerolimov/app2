import { Redirect } from 'expo-router';

/**
 * The "More" tab opens the drawer instead of navigating (see `_layout.tsx`).
 * This route only exists so the tab has a slot; a direct visit goes to the dashboard.
 */
export default function More() {
  return <Redirect href="/" />;
}
