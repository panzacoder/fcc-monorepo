import 'raf/polyfill'
import 'setimmediate'
import 'app/design/tailwind/global.css'

import { Provider } from 'app/provider'
import Head from 'next/head'

import { AppProps } from 'next/app'

import iconFont from 'react-native-vector-icons/Fonts/Feather.ttf'

const iconFontStyles = `@font-face {
  src: url(${iconFont});
  font-family: MaterialCommunityIcons;
}`

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Solito Example App</title>
        <meta
          name="description"
          content="Expo + Next.js with Solito. By Fernando Rojo."
        />
        <link rel="icon" href="/favicon.ico" />
        <style>{iconFontStyles}</style>
      </Head>
      <Provider>
        <Component {...pageProps} />
      </Provider>
    </>
  )
}

export default MyApp
