# Aplicación de Películas con React Native

Esta es una aplicación móvil desarrollada con React Native que permite explorar películas populares, buscar y ver detalles utilizando la API de [The Movie Database (TMDB)](https://www.themoviedb.org/).

## Características

- **Lista de Películas Populares**: Muestra las películas más populares del momento.
- **Scroll Infinito**: Carga más películas automáticamente a medida que el usuario hace scroll.
- **Búsqueda en Tiempo Real**: Un campo en la barra de navegación permite buscar películas. La búsqueda se realiza con "debounce" para optimizar las llamadas a la API.
- **Pantalla de Detalle**: Muestra información detallada de cada película, como su sinopsis, puntuación y géneros.
- **Pull-to-Refresh**: Permite al usuario actualizar la lista de películas deslizando hacia abajo.
- **Manejo de Estados**: Gestiona de forma clara los estados de carga, error y listas vacías para una mejor experiencia de usuario.
- **Testing**: Incluye ejemplos de snapshot tests para asegurar la integridad de los componentes.

## Tecnologías y Librerías

Este proyecto utiliza una selección de librerías modernas para crear una experiencia de desarrollo y de usuario robusta y eficiente.

- **React Native**: Framework principal para el desarrollo de aplicaciones nativas para iOS y Android con JavaScript y React.
- **TypeScript**: Añade tipado estático al código, lo que resulta en una mayor robustez, mantenibilidad y una mejor experiencia de desarrollo.
- **TanStack Query (`@tanstack/react-query`)**: **La elección clave para la gestión del estado del servidor.** Se prefirió sobre Redux para esta tarea porque simplifica drásticamente la obtención de datos (`fetching`), el cacheo, la paginación y el manejo de estados de carga/error. Mantiene la lógica de la API separada de la UI y elimina la necesidad de escribir `actions`, `reducers` y `thunks` para cada llamada a la API.
- **React Navigation (`@react-navigation/native`)**: La solución estándar para la navegación y el enrutamiento en React Native. Se utiliza `native-stack` para una navegación nativa y de alto rendimiento.
- **AsyncStorage (`@react-native-async-storage/async-storage`)**: Proporciona un sistema de almacenamiento persistente clave-valor en el dispositivo, ideal para guardar preferencias de usuario o tokens de sesión.
- **Jest y React Test Renderer**: Framework de testing para JavaScript. Se utiliza para escribir y ejecutar tests unitarios y de snapshot, garantizando que los componentes no cambien de forma inesperada.

- **No use redux para variar y porque para este caso capaz y es sobre ingenieria de software solo llame al servidor en este ejemplo**:
## Requisitos Previos

Asegúrate de tener configurado tu entorno de desarrollo para React Native. Sigue la [guía oficial](https://reactnative.dev/docs/environment-setup) para tu sistema operativo.

- Node.js (>= 20)
- Watchman (para macOS)
- JDK (para desarrollo en Android)
- Xcode (para desarrollo en iOS)

## Instalación y Ejecución

Sigue estos pasos para poner en marcha el proyecto en tu máquina local.

1.  **Clonar el repositorio**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd prueba
    ```

2.  **Instalar dependencias**
    ```bash
    npm install
    ```

3.  **Configurar la Clave de API**
    Este proyecto requiere una clave de API de The Movie Database (TMDB).
    - Crea un archivo en la ruta `src/enviroment.ts`.
    - Añade el siguiente contenido, reemplazando `'token'` con tu clave real:
      ```typescript
      // src/enviroment.ts
      export const token = 'TU_API_KEY';
      ```

4.  **Instalar Pods (solo para iOS)**
    ```bash
    npx pod-install
    ```

5.  **Ejecutar la aplicación**

    - **Para Android:**
      ```bash
      npm run android
      ```
    - **Para iOS:**
      ```bash
      npm run ios
      ```

## Testing

Para ejecutar los tests y verificar que todos los componentes funcionan como se espera, utiliza el siguiente comando:

```bash
npm test
```

Para actualizar los snapshots si has realizado cambios intencionales en la UI, ejecuta:

```bash
npm test -- -u
```