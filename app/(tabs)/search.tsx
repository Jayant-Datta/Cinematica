import {View, Text, Image, FlatList, ActivityIndicator} from 'react-native'
import React from 'react';
import {images} from "@/constants/images";
import {useRouter} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import MovieCard from "@/components/MovieCard";
import Logo from "@/assets/icons/logo.png";
import SearchBar from "@/components/SearchBar";
import {useState, useEffect} from "react";
import {updateSearchCount} from "@/services/appwrite";
import { EventRegister } from 'react-native-event-listeners';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const {
        data: movie,
        loading,
        error,
        refetch: loadMovies,
        reset,
    } = useFetch(() => fetchMovies({
        query: searchQuery
    }), false);

    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchQuery.trim()) {
                await loadMovies();
            } else {
                reset()
            }
        }, 500);
        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    useEffect(() => {
        const updateAndNotify = async () => {
            if (movie?.length > 0 && movie?.[0]) {
                await updateSearchCount(searchQuery, movie[0]);
                // Emit event to notify other components that search happened
                EventRegister.emit('searchPerformed', searchQuery);
            }
        };
        
        if (movie?.length > 0) {
            updateAndNotify();
        }
    }, [movie]);

    return (
        <View className="flex-1 bg-primary">
            <Image source={images.bg} className="flex-1 absolute w-full z-0"
                   resizeMode="cover"/>

            <FlatList
                data={movie || []}
                renderItem={({item}) => <MovieCard {...item}/>}
                keyExtractor={(item) => item.id.toString()}
                className="px-5"
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{paddingBottom: 100}}

                ListHeaderComponent={
                    <>
                        <View className="w-full flex-row justify-center mt-20 items-center">
                            <Image source={Logo} className="w-12 h-10"/>
                        </View>

                        <View className="my-5">
                            <SearchBar
                                placeholder="Search Movies..."
                                value={searchQuery}
                                onChangeText={(text: string) => setSearchQuery(text)}
                            />
                        </View>
                        {loading && (
                            <ActivityIndicator size="large" color="#0000ff"
                                              className="my-3"/>

                        )}
                        {error && (
                            <Text className="text-red-500 px-5 my-3">
                                Error: {error.message}
                            </Text>

                        )}

                        {!loading && !error && searchQuery.trim() && movie?.length > 0 &&
                            (
                                <Text className="text-xl text-white font-bold">
                                    Search Results for {''}
                                    <Text className="text-accent">{searchQuery}</Text>

                                </Text>
                            )
                        }

                    </>

                }

                ListEmptyComponent={
                    !loading && !error ? (
                        <View className="mt-10 px-5">
                            <Text className="text-center text-gray-500">
                                {searchQuery.trim() ? "No movies found" : "Search for a movie"}
                            </Text>
                        </View>
                    ) : null
                }
            />
        </View>
    );
}

export default Search;