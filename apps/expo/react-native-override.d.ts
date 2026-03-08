import 'react-native'

declare module 'react-native' {
  interface ViewProps {
    className?: string
    cssInterop?: boolean
  }
  interface TextProps {
    className?: string
    cssInterop?: boolean
  }
  interface ImagePropsBase {
    className?: string
    cssInterop?: boolean
  }
  interface ScrollViewProps {
    contentContainerClassName?: string
    indicatorClassName?: string
  }
  interface TextInputProps {
    placeholderClassName?: string
  }
  interface TouchableWithoutFeedbackProps {
    className?: string
    cssInterop?: boolean
  }
  interface PressableProps {
    className?: string
  }
  interface SwitchProps {
    className?: string
    cssInterop?: boolean
  }
  interface FlatListProps<ItemT> {
    columnWrapperClassName?: string
  }
}
