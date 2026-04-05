import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Image, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { account, ID } from '@/services/appwrite';
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      showAlert('Error', 'Please fill all fields.');
      return;
    }
    
    if (password !== confirmPassword) {
      showAlert('Error', 'Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await account.create(ID.unique(), email, password, name);
      showAlert('Success', 'Account created successfully!');
      setTimeout(() => {
        router.replace('/login');
      }, 1500);
    } catch (err) {
      const error = err as Error;
      console.log('Signup error:', error.message);
      setLoading(false);
      showAlert('Error', error.message);
    }
  };

  const showAlert = (title: string, message: string) => {
    Alert.alert(
      title,
      message,
      [{ text: 'OK' }],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-primary">
        <Image source={images.bg} className="absolute w-full h-full z-0" />
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full h-full z-0" />
      
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingVertical: 20,
          justifyContent: 'center'
        }}>
        
        <Image source={icons.logo} className="w-16 h-14 my-6 mx-auto" />
        
        <View className="bg-black/30 p-6 rounded-lg backdrop-blur-md">
          <Text className="text-2xl font-bold mb-6 text-white text-center">Create Account</Text>
          
          <View className="mb-4">
            <Text className="text-white mb-1 font-medium">Name</Text>
            <TextInput
              placeholder="Enter your full name"
              placeholderTextColor="#9ca3af"
              value={name}
              onChangeText={setName}
              className="border border-gray-300/30 p-3 rounded-lg bg-black/20 text-white"
            />
          </View>
          
          <View className="mb-4">
            <Text className="text-white mb-1 font-medium">Email</Text>
            <TextInput
              placeholder="Enter your email"
              placeholderTextColor="#9ca3af"
              value={email}
              onChangeText={setEmail}
              className="border border-gray-300/30 p-3 rounded-lg bg-black/20 text-white"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          
          <View className="mb-4">
            <Text className="text-white mb-1 font-medium">Phone</Text>
            <TextInput
              placeholder="Enter your phone number"
              placeholderTextColor="#9ca3af"
              value={phone}
              onChangeText={setPhone}
              className="border border-gray-300/30 p-3 rounded-lg bg-black/20 text-white"
              keyboardType="phone-pad"
            />
          </View>
          
          <View className="mb-4">
            <Text className="text-white mb-1 font-medium">Password</Text>
            <TextInput
              placeholder="Create a password"
              placeholderTextColor="#9ca3af"
              value={password}
              secureTextEntry
              onChangeText={setPassword}
              className="border border-gray-300/30 p-3 rounded-lg bg-black/20 text-white"
            />
          </View>
          
          <View className="mb-6">
            <Text className="text-white mb-1 font-medium">Confirm Password</Text>
            <TextInput
              placeholder="Confirm your password"
              placeholderTextColor="#9ca3af"
              value={confirmPassword}
              secureTextEntry
              onChangeText={setConfirmPassword}
              className="border border-gray-300/30 p-3 rounded-lg bg-black/20 text-white"
            />
          </View>
          
          <TouchableOpacity
            onPress={handleSignup}
            className="bg-blue-500 py-3 px-4 rounded-lg items-center"
          >
            <Text className="text-white font-bold text-lg">Sign Up</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => router.push('/login')} className="mt-6 items-center">
            <Text className="text-white">Already have an account? <Text className="text-blue-400 font-bold">Login</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}