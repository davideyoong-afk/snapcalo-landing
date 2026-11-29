export const APP_STORE_URL = 'https://apps.apple.com/app/id6816648425'
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.snapcalo.mobile'

// iPadOS can identify itself as a Mac when requesting desktop websites.
export function deviceStoreUrl(userAgent: string, platform: string, maxTouchPoints: number) {
  if (/android/i.test(userAgent)) return PLAY_URL
  if (/iPad|iPhone|iPod/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)) {
    return APP_STORE_URL
  }
  return null
}
