import React, { useEffect, useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Person from "@/assets/icons/person.png";
import { getUser, logout } from '@/services/appwrite'; // adjust path if needed
import { useRouter } from 'expo-router';

const Profile = () => {
  const [user, setUser] = useState<{ name?: string, email?: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUser(); // Fetch user from Appwrite
        setUser(userData);
      } catch (err) {
        console.error('Error fetching user:', err);
        router.replace('/login'); // Redirect to login if no user is found
      }
    };

    fetchUser();
  }, []); // Empty dependency array ensures this runs only once on mount

  const handleLogout = async () => {
    try {
      await logout(); // Log the user out using the Appwrite method
      router.replace('/login'); // Replace the current route with login, so user can't navigate back
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  // While user data is being fetched
  if (!user) return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-white">Loading...</Text>
    </View>
  );

  return (
    <View className="bg-primary flex-1 px-10">
      <View className="flex justify-center items-center flex-1 flex-col gap-5">
        {/* Profile picture (using the imported image) */}
        <Image source={Person} className="size-10" tintColor="#fff" />

        {/* Display user's name or fallback */}
        <Text className="text-white text-lg font-semibold">
          {user?.name || 'Guest'}
        </Text>

        {/* Display user's email or fallback */}
        <Text className="text-gray-400 text-base">
          {user?.email || 'No email found'}
        </Text>

        {/* Logout button */}
        <Pressable
          onPress={handleLogout}
          className="bg-red-500 px-6 py-3 rounded-2xl mt-8"
        >
          <Text className="text-white text-base font-medium">Logout</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Profile;
