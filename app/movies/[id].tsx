import { View, Text, ScrollView, Image, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import useFetch from "@/services/useFetch";
import { fetchMovieDetails } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import StarIcon from "@/assets/icons/star.png";
import Arrow from "@/assets/icons/arrow.png";
import SaveIcon from "@/assets/icons/save.png";
import { TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { saveMovie, getUser } from "@/services/appwrite";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className=" flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-200 font-bold text-base">{value || "N/A"}</Text>
  </View>
);

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const [userId, setUserId] = useState<string | null>(null);
  const [isSaving, setSaving] = useState(false);

  const { data: movie, loading } = useFetch(() =>
    fetchMovieDetails(id as string),
  );

  // Get current user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getUser();
        if (user) {
          setUserId(user.$id);
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    fetchUser();
  }, []);

  const handleSaveMovie = async () => {
    if (!userId) {
      Alert.alert(
        "Not logged in",
        "Please log in to save movies to your watchlist",
        [{ text: "OK", onPress: () => router.push("/profile") }],
      );
      return;
    }

    if (!movie) return;

    try {
      setSaving(true);
      await saveMovie(movie, userId);
      Alert.alert("Success", "Movie added to your watchlist!");
    } catch (error) {
      console.error("Failed to save movie:", error);
      Alert.alert(
        "Error",
        "Failed to save movie to watchlist. Try again later.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View className="bg-primary flex-1">
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 80,
        }}
      >
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
            }}
            className="w-full
                     h-[550px] "
          />
        </View>

        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white font-bold text-xl">{movie?.title}</Text>
          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">
              {movie?.release_date?.split("-")[0]}
            </Text>
            <Text className="text-light-200 text-sm">{movie?.runtime}m</Text>
          </View>

          <View className="flex-row items-center justify-between w-full mt-2">
            <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1">
              <Image source={StarIcon} className="size-4" />
              <Text className="text-white font-bold text-sm">
                {Math.round(movie?.vote_average ?? 0)}/10
              </Text>

              <Text className="text-light-200 text-sm">
                ({movie?.vote_count} votes)
              </Text>
            </View>

            <TouchableOpacity
              className="flex-row items-center bg-accent px-3 py-1.5 rounded-md gap-x-1"
              onPress={handleSaveMovie}
              disabled={isSaving}
            >
              <Image source={SaveIcon} className="size-4" tintColor="#fff" />
              <Text className="text-white font-bold text-sm">
                {isSaving ? "Saving..." : "Add to Watchlist"}
              </Text>
            </TouchableOpacity>
          </View>

          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join(" - ") || "N/A"}
          />
          <View className=" flex flex-row gap-x-4 w-1/2">
            <MovieInfo
              label="Budget"
              value={`$${(movie?.budget ?? 0) / 1_000_000} millions`}
            />
            <MovieInfo
              label="Box Office Collection"
              value={`$${Math.round(movie?.revenue ?? 0) / 1_000_000} millions`}
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={
              movie?.production_companies.map((c) => c.name).join(" - ") ||
              "N/A"
            }
          />
        </View>
      </ScrollView>

      <TouchableOpacity
        className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
        onPress={router.back}
      >
        <Image
          source={Arrow}
          className="size-5 mr-1 mt-0.5 rotate-180"
          tintColor="#fff"
        />
        <Text className="text-white font-semibold text-base">Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetails;
