import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Image, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { account } from '@/services/appwrite';
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const loginUser = async () => {
    if (!email || !password) return Alert.alert('Error', 'All fields are required.');

    setLoading(true);

    try {
      await account.createEmailPasswordSession(email, password);
      const user = await account.get();
      console.log('Logged in:', user);
      router.replace('/');
    } catch (err) {
      const error = err as Error;
      console.log('Login error:', error.message);
      setLoading(false);
      if (error.message.includes('invalid credentials')) {
        Alert.alert('Error', 'Invalid email or password.');
      } else {
        Alert.alert('Error', error.message);
      }
    }
  };

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full h-full z-0"/>
      
      <View className="flex-1 px-5 justify-center">
        <Image source={icons.logo} className="w-12 h-10 mb-10 mx-auto"/>
        
        <Text className="text-2xl text-white font-bold mb-6 text-center">Login to MovieFlix</Text>
        
        <View className="bg-black/30 p-5 rounded-lg backdrop-blur-md">
          <TextInput
            placeholder="Email"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            className="border border-gray-700 bg-gray-800/80 p-4 mb-4 rounded-lg text-white"
          />
          
          <TextInput
            placeholder="Password"
            placeholderTextColor="#9ca3af"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
            className="border border-gray-700 bg-gray-800/80 p-4 mb-6 rounded-lg text-white"
          />
          
          <TouchableOpacity 
            onPress={loginUser} 
            disabled={loading}
            className="bg-blue-600 p-4 rounded-lg items-center mb-4"
          >
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <Text className="text-white font-bold text-base">LOGIN</Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => router.push('/signup')}>
            <Text className="text-center text-gray-300 mt-4">
              Don't have an account? <Text className="text-blue-400 font-bold">Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}