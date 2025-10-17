// src/components/PeliculaDetail.tsx
import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image, ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { peliculaService } from '../services/peliculaServices';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/rootStacksParams';

type Props = NativeStackScreenProps<RootStackParamList, 'PeliculaDetail'>;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const PeliculaDetail = ({ route }: Props) => {
  const { movieId } = route.params;

  const { data: movie, isLoading, isError, error } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => peliculaService.getMovieDetails(movieId),
  });

  if (isLoading) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  if (isError) {
    return <Text style={styles.errorText}>Error: {error.message}</Text>;
  }

  return (
    <ScrollView>
      <Image source={{ uri: `${IMAGE_BASE_URL}${movie?.poster_path}` }} style={styles.poster} />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{movie?.title}</Text>
        <Text style={styles.rating}>Puntuación: {movie?.vote_average.toFixed(1)} / 10</Text>
        <Text style={styles.overview}>{movie?.overview}</Text>
        <View style={styles.genresContainer}>
          {movie?.genres.map(genre => (
            <Text key={genre.id} style={styles.genre}>{genre.name}</Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: 'red',
        textAlign: 'center',
    },
    poster: {
        width: '100%',
        height: 500,
        borderRadius: 10,
    },
    contentContainer: {
        padding: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    rating: {
        fontSize: 18,
        marginBottom: 10,
    },
    overview: {
        fontSize: 16,
        marginBottom: 10,
    },
    genresContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    genre: {
        fontSize: 16,
        marginRight: 10,
        marginBottom: 5,
    },
});


export default PeliculaDetail;