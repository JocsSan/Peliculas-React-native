// __tests__/App.test.tsx
import React from 'react';
import renderer, { act, ReactTestRenderer } from 'react-test-renderer';
import PeliculaDetail from '../src/components/detallePelis';

// ... (mocks)
jest.mock('@tanstack/react-query', () => ({ useQuery: jest.fn() }));
jest.mock('../src/services/peliculaServices');
const { useQuery } = require('@tanstack/react-query');

describe('<PeliculaDetail />', () => {
  const mockRoute = {
    key: 'PeliculaDetail-key',
    name: 'PeliculaDetail' as const,
    params: { movieId: 123 },
  };
  const mockNavigation: any = {
    navigate: jest.fn(),
    goBack: jest.fn(),
    setOptions: jest.fn(),
  };

  it('renders correctly while loading', () => {
    useQuery.mockReturnValue({ isLoading: true, isError: false, error: null, data: null });
    let tree: ReactTestRenderer;
    act(() => {
      tree = renderer.create(<PeliculaDetail route={mockRoute} navigation={mockNavigation} />);
    });
    expect(tree!.toJSON()).toMatchSnapshot();
  });

  it('renders correctly on error', () => {
    useQuery.mockReturnValue({ isLoading: false, isError: true, error: new Error('No se pudo cargar la película'), data: null });
    let tree: ReactTestRenderer;
    act(() => {
      tree = renderer.create(<PeliculaDetail route={mockRoute} navigation={mockNavigation} />);
    });
    expect(tree!.toJSON()).toMatchSnapshot();
  });

  it('renders correctly with movie data', () => {
    // SOLUCIÓN: Completamos el objeto mock con todos los datos necesarios
    const mockMovie = {
      id: 123,
      title: 'Película de Prueba',
      poster_path: '/test.jpg',
      release_date: '2025-10-17',
      overview: 'Esta es una sinopsis de prueba.',
      vote_average: 8.5, // Propiedad que faltaba
      genres: [{ id: 1, name: 'Acción' }, { id: 2, name: 'Aventura' }],
    };

    useQuery.mockReturnValue({
      isLoading: false,
      isError: false,
      error: null,
      data: mockMovie,
    });

    let tree: ReactTestRenderer;
    act(() => {
      tree = renderer.create(<PeliculaDetail route={mockRoute} navigation={mockNavigation} />);
    });
    expect(tree!.toJSON()).toMatchSnapshot();
  });
});