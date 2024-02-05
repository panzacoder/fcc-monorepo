import React, { useState } from 'react'
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  Alert,
  TextInput
} from 'react-native'
import { router } from 'expo-router'
import { CallPostService } from '../../provider/fetchServerData'
import { BASE_URL, USER_LOGIN } from '../../constant/urlConstants'
import { getUserDeviceInformation } from '../../utils/utils'
import PtsLoader from 'app/ui/PtsLoader'
import PtsTextInput from 'app/ui/PtsTextInput'
import PtsHeader from 'app/ui/PtsHeader'
import { Button } from 'app/ui/button'
export default function Login() {
  const [email, onChangeEmail] = useState('')
  const [password, onChangePassword] = useState('')
  const [isLoading, setLoading] = useState(false)
  const [isShowPassword, onChangeShowPassword] = useState(false)
  async function buttonPressed() {
    if (!email) {
      Alert.alert('', 'Please Enter Email')
      return
    }
    if (!password) {
      Alert.alert('', 'Please Enter Password')
      return
    }
    setLoading(true)
    let deviceInfo = await getUserDeviceInformation()
    let loginURL = `${BASE_URL}${USER_LOGIN}`
    let dataObject = {
      header: deviceInfo,
      appuserVo: {
        emailOrPhone: email,
        credential: password,
        rememberMe: true
      }
    }
    CallPostService(loginURL, dataObject)
      .then(async (data: any) => {
        setLoading(false)
        if (data.status === 'SUCCESS') {
          console.log('login success', data)
          router.replace('/home')
        } else if (data.errorCode === 'RVF_101') {
          Alert.alert('', 'Do verification')
        } else {
          Alert.alert('', data.message)
        }
      })
      .catch((error) => {
        setLoading(false)
        console.log(error)
      })
  }

  return (
    <View className="m-auto grid h-full">
      <View className="mx-4 my-auto rounded-2xl bg-white p-4">
        <PtsLoader loading={isLoading} />
        <View className="flex flex-row justify-between">
          <Image
            source={require('../../assets/fcc-logos/textStacked.png')}
            className="h-[40] w-[200]"
            resizeMode={'contain'}
            alt="logo"
          />
        </View>
        <View className=" ">
          <PtsTextInput
            className={`m-5 h-[50] w-[90%] rounded-[5px] border-[1px] border-[#808080] px-5 `}
            onChangeText={onChangeEmail.bind(this)}
            placeHolder={'Email Address'}
            value={email}
            defaultValue=""
          />
          <View className="flex-row">
            <TextInput
              onChangeText={(password) => onChangePassword(password)}
              className={`mx-5 h-[50] w-[90%] rounded-[5px] border-[1px] border-[#808080] px-5`}
              autoCorrect={false}
              secureTextEntry={!isShowPassword}
              placeholder="Password*"
              value={password}
              defaultValue=""
            />
            <TouchableOpacity
              onPress={() => {
                onChangeShowPassword(!isShowPassword)
              }}
            >
              <Image
                source={
                  isShowPassword
                    ? require('../../../../assets/view.png')
                    : require('../../../../assets/hide.png')
                }
                className="absolute bottom-[0] right-[25] top-[15] h-[20] w-[20]  "
                resizeMode={'contain'}
                alt="logoWithText"
              />
            </TouchableOpacity>
          </View>
          <View className="ml-[20] mt-[10] flex-row">
            <Text className=" self-center text-center text-[16px] text-black">
              {'New here?'}
            </Text>
            <Text
              onPress={() => {
                router.replace('/signUp')
              }}
              className="ml-[20] self-center text-center text-[16px] text-[#0C68DC]"
            >
              {'Sign Up'}
            </Text>
          </View>
          <View className="mt-[20] flex-row justify-between">
            <Button
              title="Forgot Password?"
              variant="link"
              onPress={() => {
                router.push('/forgotPassword')
              }}
            />

            <Button
              title="Log in"
              trailingIcon="arrow-right"
              onPress={buttonPressed}
              className=""
            />
          </View>
        </View>
      </View>
    </View>
  )
}
