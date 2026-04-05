import { View, Text, Image, FlatList, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import SavedIcon from '@/assets/icons/save.png';
import { database, getUser } from '@/services/appwrite';
import { Query } from 'appwrite';
import { PartialMovie } from '@/types/Partial';
import { router, useFocusEffect } from 'expo-router';

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLECTION_ID!;

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 3;
const SPACING = 8;
const ITEM_WIDTH = (width - (SPACING * (COLUMN_COUNT + 1))) / COLUMN_COUNT;

const Saved = () => {
  const [movies, setMovies] = useState<PartialMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  const fetchSavedMovies = async (userIdToFetch: string) => {
    try {
      setLoading(true);
      
      const result = await database.listDocuments(DATABASE_ID, COLECTION_ID, [
        Query.equal('userId', userIdToFetch),
        Query.orderDesc('$createdAt') 
      ]);

      console.log(`Found ${result.documents.length} saved movies for user ${userIdToFetch}`);
      const mapped = result.documents.map((doc: any) => ({
        id: doc.movieId, 
        title: doc.title,
        poster_path: doc.posterUrl,
        documentId: doc.$id 
      }));

      setMovies(mapped);
    } catch (err) {
      console.error('Failed to fetch saved movies:', err);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getUser();
        if (user) {
          setUserId(user.$id);
        }
      } catch (err) {
        console.error('Failed to fetch user:', err);
      }
    };

    fetchUser();
  }, []);

  
  useFocusEffect(
    useCallback(() => {
      if (userId) {
        fetchSavedMovies(userId);
      }
      
      return () => {
        
      };
    }, [userId])
  );

  const handleMoviePress = (movieId: number | string) => {
    router.push(`/movies/${movieId}`);
  };

  const renderItem = ({ item }: { item: PartialMovie }) => (
    <TouchableOpacity 
      className="mb-4 items-center"
      style={{ width: ITEM_WIDTH, marginHorizontal: SPACING / 2 }}
      onPress={() => handleMoviePress(item.id)}
    >
      <Image 
        source={{ uri: item.poster_path }}
        style={{ 
          width: ITEM_WIDTH, 
          height: ITEM_WIDTH * 1.5, 
          borderRadius: 8 
        }}
        resizeMode="cover"
      />
      <Text className="text-white text-xs mt-2 text-center" numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  if (loading && !movies.length) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (!userId) {
    return (
      <View className="flex-1 bg-primary justify-center items-center p-5">
        <Image source={SavedIcon} className="size-10 mb-4" tintColor="#fff" />
        <Text className="text-white text-lg text-center mb-4">
          Please log in to view your watchlist
        </Text>
        <TouchableOpacity
          className="bg-accent px-6 py-3 rounded-lg"
          onPress={() => router.push("/profile")}
        >
          <Text className="text-white font-semibold">Go to Profile</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="bg-primary flex-1 px-2">
      {/* Centered heading with larger font */}
      <View className="items-center mt-6 mb-4">
        <Text className="text-white text-2xl font-bold">My Watchlist</Text>
      </View>
      
      {movies.length === 0 ? (
        <View className="flex justify-center items-center flex-1 flex-col gap-5">
          <Image source={SavedIcon} className="size-10" tintColor="#fff" />
          <Text className="text-gray-200 text-base text-center">
            Your watchlist is empty.
          </Text>
          <TouchableOpacity
            className="bg-accent px-6 py-3 rounded-lg mt-4"
            onPress={() => router.push("/")}
          >
            <Text className="text-white font-semibold">Discover Movies</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          key={`column-${COLUMN_COUNT}`}
          data={movies}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          numColumns={COLUMN_COUNT}
          contentContainerStyle={{ 
            paddingTop: 10, 
            paddingBottom: 20,
            paddingHorizontal: SPACING / 2
          }}
          columnWrapperStyle={{ 
            justifyContent: 'flex-start',
            marginBottom: SPACING
          }}
          showsVerticalScrollIndicator={false}
          refreshing={loading}
          onRefresh={() => userId && fetchSavedMovies(userId)}
        />
      )}
    </View>
  );
};

export default Saved;