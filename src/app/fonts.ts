import localFont from 'next/font/local'

/**
 * Clash Display - Display/Heading font
 * Download: https://www.fontshare.com/fonts/clash-display
 */
export const clashDisplay = localFont({
  src: '../../public/fonts/ClashDisplay-Variable.woff2',
  variable: '--font-clash-display',
  display: 'swap',
  weight: '200 700',
})

/**
 * Satoshi - Body font
 * Download: https://www.fontshare.com/fonts/satoshi
 */
export const satoshi = localFont({
  src: '../../public/fonts/Satoshi-Variable.woff2',
  variable: '--font-satoshi',
  display: 'swap',
  weight: '300 900',
})

/**
 * Cabinet Grotesk - Alternative heading font
 * Download: https://www.fontshare.com/fonts/cabinet-grotesk
 */
export const cabinetGrotesk = localFont({
  src: '../../public/fonts/CabinetGrotesk-Variable.woff2',
  variable: '--font-cabinet-grotesk',
  display: 'swap',
  weight: '100 900',
})

/**
 * General Sans - Alternative body font
 * Download: https://www.fontshare.com/fonts/general-sans
 */
export const generalSans = localFont({
  src: '../../public/fonts/GeneralSans-Variable.woff2',
  variable: '--font-general-sans',
  display: 'swap',
  weight: '200 700',
})
