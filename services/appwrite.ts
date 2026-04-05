import { Client, Databases, ID, Query, Account } from "react-native-appwrite";
import { PartialMovie } from '@/types/Partial';
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
const COLECTION_ID=process.env.EXPO_PUBLIC_APPWRITE_COLECTION_ID!;
const client = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
  .setPlatform('com.cinematica.movieapp');


const account = new Account(client);

export const signup = async (email: string, password: string, name: string) => {
  try {
    const response = await account.create(ID.unique(), email, password, name);
    return response;
  } catch (error) {
    console.error('Signup failed:', error);
    throw error;
  }
};

export const login = async (email: string, password: string) => {
  try {
    const session = await account.createEmailPasswordSession(email, password);
    return session;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

export const getUser = async () => {
  try {
    const user = await account.get();
    return user;
  } catch (err) {
    console.error('Failed to fetch user', err);
    throw err;
  }
};

export const logout = async () => {
  try {
    await account.deleteSession('current');
  } catch (err) {
    console.error('Failed to log out:', err);
    throw err;
  }
};

const database = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal('searchTerm', query)
    ]);

    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];
      await database.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        existingMovie.$id,
        {
          count: existingMovie.count + 1
        }
      );
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      });
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc('count'),
    ]);
    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.log(error);
    return undefined;
  }
};



export const saveMovie = async (movie: Movie | MovieDetails, userId: string) => {
  try {
     
     if (!movie.id) {
      throw new Error("Movie ID is missing");
    }
    
    const movieIdString = String(movie.id); 
    
    console.log("Saving movie with ID:", movieIdString, "of type:", typeof movieIdString);

    const response = await database.createDocument(
      DATABASE_ID,
      COLECTION_ID , 
      ID.unique(),
      {
        userId,
        movieId: movie.id,
        title: movie.title,
        posterUrl: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        
      }
    );
    return response;
  } catch (error) {
    console.error('Failed to save movie:', error);
    throw error;
  }
};


export const getSavedMovies = async (userId: string): Promise<PartialMovie[]> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLECTION_ID, [
      Query.equal('userId', userId)
    ]);

    return result.documents.map((doc) => ({
      id: doc.movieId,
      title: doc.title,
      poster_path: doc.posterUrl.replace('https://image.tmdb.org/t/p/w500', ''),
    }));
  } catch (error) {
    console.error('Failed to fetch saved movies:', error);
    return [];
  }
};


export { client, database, account,ID };
