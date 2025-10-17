// src/components/pelisPopulares.tsx
import React, { useState, useLayoutEffect, useEffect, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Pressable, Image, TextInput, Button, RefreshControl } from 'react-native';
import { useInfiniteQuery } from '@tanstack/react-query';
import { peliculaService } from '../services/peliculaServices';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/rootStacksParams';

type Props = NativeStackScreenProps<RootStackParamList, 'PeliculasPopulares'>;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const PelisPopulares = ({ navigation }: Props) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timerId);
  }, [searchQuery]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <TextInput
          style={styles.headerInput}
          placeholder="Buscar películas..."
          placeholderTextColor="#999"
          onChangeText={setSearchQuery}
          value={searchQuery}
        />
      ),
    });
  }, [navigation, searchQuery]);

  const {
    data: popularData,
    fetchNextPage: fetchNextPopular,
    hasNextPage: hasNextPopular,
    isLoading: isLoadingPopular,
    isFetchingNextPage: isFetchingNextPopular,
    isError: isErrorPopular,
    error: errorPopular,
    refetch: refetchPopular,
    isRefetching: isRefetchingPopular,
  } = useInfiniteQuery({
    queryKey: ['popularMovies'],
    queryFn: ({ pageParam = 1 }) => peliculaService.getPopularMovies(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined),
  });

  const {
    data: searchData,
    fetchNextPage: fetchNextSearch,
    hasNextPage: hasNextSearch,
    isLoading: isLoadingSearch,
    isFetchingNextPage: isFetchingNextSearch,
    isError: isErrorSearch,
    error: errorSearch,
    refetch: refetchSearch,
    isRefetching: isRefetchingSearch,
  } = useInfiniteQuery({
    queryKey: ['searchMovies', debouncedQuery],
    queryFn: ({ pageParam = 1 }) => peliculaService.searchMovies(debouncedQuery, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined),
    enabled: !!debouncedQuery,
  });

  const onRefresh = useCallback(() => {
    if (debouncedQuery) {
      refetchSearch();
    } else {
      refetchPopular();
    }
  }, [debouncedQuery, refetchSearch, refetchPopular]);

  const isFetchingNextPage = isFetchingNextPopular || isFetchingNextSearch;
  const isRefreshing = (debouncedQuery ? isRefetchingSearch : isRefetchingPopular) && !isFetchingNextPage;

  const movies = (debouncedQuery ? searchData?.pages : popularData?.pages)?.flatMap(page => page.results) ?? [];
  const hasNextPage = debouncedQuery ? hasNextSearch : hasNextPopular;
  const fetchNextPage = debouncedQuery ? fetchNextSearch : fetchNextPopular;

  if (isLoadingPopular || (isLoadingSearch && !isRefreshing)) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  if (isErrorPopular || (debouncedQuery && isErrorSearch)) {
    const currentError = isErrorPopular ? errorPopular : errorSearch;
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error: {currentError?.message}</Text>
        <Button title="Reintentar" onPress={onRefresh} />
      </View>
    );
  }

  if (movies.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.noResultsText}>
          {debouncedQuery ? `No hay resultados para "${debouncedQuery}"` : "No se encontraron películas."}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={movies}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      numColumns={2}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
      ListFooterComponent={isFetchingNextPage ? <ActivityIndicator size="large" color="#007AFF" /> : null}
      refreshControl={
      <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          tintColor="#22c071ff" // iOS
          colors={['#c022abff', '#ccccccff']} // Android
      />
      }
      renderItem={({ item }) => (
        <Pressable
          style={styles.movieContainer}
          onPress={() => navigation.navigate('PeliculaDetail', { movieId: item.id })}
        >
          <Image
            source={{ uri: `${IMAGE_BASE_URL}${item.poster_path}` }}
            style={styles.poster}
            resizeMode="cover"
          />
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.date}>{item.release_date}</Text>
        </Pressable>
      )}
    />
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerInput: {
        width: '100%',
        height: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 10,
        paddingHorizontal: 15,
        color: '#000000ff',
        fontSize: 16,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    noResultsText: {
        textAlign: 'center',
        fontSize: 18,
        color: '#666',
    },
    movieContainer: {
        flex: 1,
        margin: 5,
        maxWidth: '48%',
    },
    poster: {
        width: '100%',
        height: 250,
        borderRadius: 10,
        backgroundColor: '#e0e0e0',
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 5,
    },
    date: {
        fontSize: 12,
        color: '#666',
    },
    errorText: {
        color: 'red',
        textAlign: 'center',
        marginBottom: 10,
        fontSize: 16,
    },
});

export default PelisPopulares;