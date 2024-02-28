'use client'

import { AccentButton } from 'app/ui/accent-button'
import { View, Text, Platform } from 'react-native'
import { Typography } from 'app/ui/typography'
import { useRouter } from 'solito/navigation'
// import {
//   Select,
//   type Option,
//   SelectTrigger,
//   SelectValue,
//   SelectContent,
//   SelectGroup,
//   SelectLabel,
//   SelectItem
// } from 'app/components/ui/select'
// import { useSafeAreaInsets } from 'react-native-safe-area-context'
// import { useState } from 'react'

export function SplashScreen() {
  const router = useRouter()

  // const VALUES = {
  //   apple: 'Apple',
  //   banana: 'Banana',
  //   blueberry: 'Blueberry',
  //   grapes: 'Grapes',
  //   pineapple: 'Pineapple'
  // }
  //
  // const [open, setOpen] = useState(false)
  // const [value, setValue] = useState<Option>()
  // const insets = useSafeAreaInsets()
  // const contentInsets = {
  //   top: insets.top,
  //   bottom: insets.bottom,
  //   left: 12,
  //   right: 12
  // }
  //
  // function onValueChange(val: Option) {
  //   // prevent unselecting on native to replicate web behavior
  //   if (val) {
  //     // On web, the label and the value are the same.
  //     // Ex: { label: 'apple', value: 'apple' }
  //     // To replicate the native behavior, we need to set the proper label
  //     if (Platform.OS === 'web') {
  //       val.label =
  //         val.label in VALUES
  //           ? VALUES[val.label as keyof typeof VALUES]
  //           : val.label
  //     }
  //     setValue(val)
  //   }
  // }

  return (
    <View className="native:pt-60 web:pt-40 flex h-full w-full flex-1 px-4 md:justify-center md:pt-0">
      {/* <Select */}
      {/*   open={open} */}
      {/*   onOpenChange={setOpen} */}
      {/*   value={value} */}
      {/*   onValueChange={onValueChange} */}
      {/* > */}
      {/*   <SelectTrigger className="w-[250px]"> */}
      {/*     <SelectValue */}
      {/*       className="text-foreground native:text-lg text-sm" */}
      {/*       placeholder="Select a fruit" */}
      {/*     /> */}
      {/*   </SelectTrigger> */}
      {/*   <SelectContent insets={contentInsets} className="w-[250px]"> */}
      {/*     <SelectGroup> */}
      {/*       <SelectLabel>Fruits</SelectLabel> */}
      {/*       <SelectItem label="Apple" value="apple"> */}
      {/*         Apple */}
      {/*       </SelectItem> */}
      {/*       <SelectItem label="Banana" value="banana"> */}
      {/*         Banana */}
      {/*       </SelectItem> */}
      {/*       <SelectItem label="Blueberry" value="blueberry"> */}
      {/*         Blueberry */}
      {/*       </SelectItem> */}
      {/*       <SelectItem label="Grapes" value="grapes"> */}
      {/*         Grapes */}
      {/*       </SelectItem> */}
      {/*       <SelectItem label="Pineapple" value="pineapple"> */}
      {/*         Pineapple */}
      {/*       </SelectItem> */}
      {/*     </SelectGroup> */}
      {/*   </SelectContent> */}
      {/* </Select> */}
      <Typography
        variant="h3"
        as="h1"
        className="text-center font-bold text-white"
      >
        Caregiving can be <Text className="italic">heavy</Text>.
        {"\n\nLet's lighten the load."}
      </Typography>

      <View className="absolute bottom-20 right-4 flex flex-col items-end gap-4 ">
        <AccentButton title="Log in" onPress={() => router.push('/login')} />
        <AccentButton title="Sign up" onPress={() => router.push('/sign-up')} />
      </View>
    </View>
  )
}
