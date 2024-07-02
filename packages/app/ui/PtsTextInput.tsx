'use client'

import {
  InputAccessoryView,
  Text,
  TextInput,
  TextInputProps,
  View
} from 'react-native'
import { cn } from './utils'
import React from 'react'
import { Button } from './button'

export type PtsTextInputProps = {
  keyboard?: TextInputProps['keyboardType']
  isEditable?: TextInputProps['editable']
  onChangeText?: TextInputProps['onChangeText']
  trailingSlot?: React.ReactNode
  valid?: boolean
  textClassName?: string
  label?: string
  accessoryContent?: React.ReactNode
} & TextInputProps

const PtsTextInput = React.forwardRef(function PtsTextInput(
  {
    className,
    textClassName,
    onChangeText,
    valid = true,
    keyboard = 'default',
    keyboardType = keyboard,
    isEditable = true,
    editable = isEditable,
    trailingSlot,
    onSubmitEditing,
    returnKeyType = 'next',
    placeholder,
    label = placeholder,
    value,
    accessoryContent,
    ...rest
  }: PtsTextInputProps,
  ref: React.Ref<TextInput>
) {
  const inputAccessoryViewID = `input-accessory-view-${Math.random()}`
  return (
    <View className="flex ">
      {label && (
        <Text className="text-muted-foreground px-1 text-sm">{label}</Text>
      )}
      <View
        className={cn(
          'flex flex-row justify-between rounded-lg ',
          valid ? 'border-gray-400' : 'border-destructive',
          editable ? '' : 'bg-muted',
          className
        )}
      >
        <TextInput
          ref={ref}
          className={cn(
            'active:border-primary focus:border-primary flex-1 flex-row rounded-lg  border-[1px] border-gray-400 px-4 py-3 placeholder:text-gray-400',
            editable ? '' : 'text-muted-foreground',
            textClassName
          )}
          placeholder={placeholder}
          value={value}
          editable={editable}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          blurOnSubmit={!onSubmitEditing}
          onSubmitEditing={onSubmitEditing}
          inputAccessoryViewID={inputAccessoryViewID}
          onChangeText={(text) => {
            onChangeText && onChangeText(text)
          }}
          {...rest}
        />
        <InputAccessoryView nativeID={inputAccessoryViewID}>
          {accessoryContent}
        </InputAccessoryView>
        <View className="absolute bottom-0 right-3 top-0 flex justify-center">
          {trailingSlot}
        </View>
      </View>
    </View>
  )
})

export const AccessoryView = ({ children }) => {
  return <View className="bg-card flex flex-row justify-end">{children}</View>
}

export default PtsTextInput
