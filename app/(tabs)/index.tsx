import {Image, Text, ScrollView, View, ActivityIndicator, FlatList} from "react-native";
import { Link } from 'expo-router';
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { useRouter } from 'expo-router';
import useFetch from "@/services/useFetch";
import {fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";
import {getTrendingMovies} from "@/services/appwrite";
import TrendingCard from "@/components/TrendingCard";
import { useEffect, useState } from "react";
import { getUser } from "@/services/appwrite";
import { EventRegister } from 'react-native-event-listeners';

export default function Index() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [trendingMoviesState, setTrendingMoviesState] = useState<any[]>([]);

    
    const {
      data: trendingMovies,
      loading: trendingLoading,
      error: trendingError,
      refetch: refreshTrending
    } = useFetch(getTrendingMovies);

    const {
      data: movie,
      loading: moviesLoading,
      error: moviesError
    } = useFetch(() => fetchMovies({
      query: ''
    }));

    useEffect(() => {
      const fetchUser = async () => {
        try {
          const currentUser = await getUser();
          setUser(currentUser);
          setLoading(false);
        } catch (err) {
          setLoading(false);
          router.replace("/login");
        }
      };

      fetchUser();
      
      
      const searchUpdateListener = EventRegister.addEventListener(
        'searchPerformed',
        async () => {
          try {
            
            const updatedTrending = await refreshTrending();
            setTrendingMoviesState(updatedTrending);
          } catch (error) {
            console.error("Failed to refresh trending:", error);
          }
        }
      );

      return () => {
        
        EventRegister.removeEventListener(searchUpdateListener as string);
      };
    }, []);

 
    useEffect(() => {
      if (trendingMovies) {
        setTrendingMoviesState(trendingMovies);
      }
    }, [trendingMovies]);

   
    if (loading || moviesLoading || trendingLoading) {
      return <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center" />;
    }

    
    if (moviesError || trendingError) {
      return <Text>Error: {moviesError?.message || trendingError?.message}</Text>;
    }

    return (
      <View className="flex-1 bg-primary">
        <Image source={images.bg} className="absolute w-full z-0"/>

        <ScrollView
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            minHeight:"100%", paddingBottom:10 }}>

          <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto"/>

          <View className="flex-1 mt-5">
            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie "
            />

            {trendingMoviesState && trendingMoviesState.length > 0 && (
              <View className="mt-10" >
                <Text className="text-lg text-white font-bold mb-3 ">Trending Movies</Text>
              </View>
            )}

            <>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
                className="mb-4 mt-3"
                data={trendingMoviesState}
                renderItem={({item, index}) => (
                  <TrendingCard movie={item} index={index}/>
                )}
                keyExtractor={(item, index) => `${item.movie_id}-${index}`}
              />

              <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
              <FlatList
                data={movie}
                renderItem={({item}) =>(
                  <MovieCard
                    {...item}
                  />
                )}
                keyExtractor={(item)=> item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: 'flex-start',
                  gap:20,
                  paddingRight:5,
                  marginBottom:10
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
              />
            </>
          </View>
        </ScrollView>
      </View>
    );
}