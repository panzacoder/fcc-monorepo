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
  interface ImageProps {
    className?: string
    cssInterop?: boolean
  }
  interface ImagePropsBase {
    className?: string
    cssInterop?: boolean
  }
  interface ScrollViewProps {
    className?: string
    contentContainerClassName?: string
    indicatorClassName?: string
  }
  interface TextInputProps {
    className?: string
    placeholderClassName?: string
  }
  interface TouchableOpacityProps {
    className?: string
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
    className?: string
    columnWrapperClassName?: string
  }
  interface InputAccessoryViewProps {
    className?: string
    cssInterop?: boolean
  }
  interface StatusBarProps {
    className?: string
    cssInterop?: boolean
  }
  interface KeyboardAvoidingViewProps {
    contentContainerClassName?: string
  }
  interface ModalBaseProps {
    presentationClassName?: string
  }
}
