import {View, Text, TouchableOpacity, Image} from 'react-native'
import React from 'react'
import {Link} from "expo-router";
import rankingGradient from "@/assets/images/rankingGradient.png";
import { images } from "@/constants/images";
import MaskedView from '@react-native-masked-view/masked-view';

interface TrendingCardProps {
  movie: {
    movie_id: number;     
    title: string;        
    poster_url: string;  
  };
  index: number;           
}

const TrendingCard = ({movie: {movie_id, title, poster_url
    }, index }: TrendingCardProps) => {
    return (
        <View>
           <Link href={`/movies/${movie_id}`} asChild>
                   <TouchableOpacity className="w-32 relative ">
                   <Image
                         source={ { uri:poster_url || 'https://via.placeholder.com/150x225?text=No+Image'} }
                         className="w-32 h-48 rounded-lg"
                         resizeMode="cover"
                   />

                   <View className="absolute bottom-9 -left-3.5 px-2 py-1 rounded-full">
                       <MaskedView maskElement={
                           <Text className="font-bold text-white text-6xl">{index+1}</Text>
                           }
                        style={{
                            width: 50, 
                            height: 50, 
                            justifyContent: 'center', 
                            alignItems: 'center', 
                            }}




                       >
                       <Image source={images.rankingGradient}
                       className="size-14"
                       resizeMode="cover" />
                       </MaskedView>

                   </View>

                   <Text className="text-sm font-bold mt-2 text-light-200"
                    numberOfLines={2}> {title}</Text>

                   </TouchableOpacity>
           </Link>
        </View>
    )
}
export default TrendingCard