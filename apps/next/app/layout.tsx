/** @jsxImportSource react */
import 'raf/polyfill'
import 'setimmediate'
import 'app/design/tailwind/global.css'

import { Provider } from 'app/provider'

// import iconFont from 'react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf'
import localFont from 'next/font/local'
const featherFont = localFont({
  src: './Fonts/Feather.ttf'
})
// const iconFontStyles = `@font-face {
//   src: url(${iconFont});
//   font-family: MaterialCommunityIcons;
// }`
//
export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={featherFont.className}>
      {/* <style>{iconFontStyles}</style> */}
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
