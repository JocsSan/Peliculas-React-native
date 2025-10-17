import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Guarda un valor en AsyncStorage.
 * @param key La clave bajo la cual se guardará el valor.
 * @param value El valor a guardar. Puede ser cualquier tipo de dato que se pueda convertir a JSON.
 */
const saveData = async (key: string, value: any): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.error('Error guardando datos en AsyncStorage', e);
  }
};

/**
 * Carga un valor desde AsyncStorage.
 * @param key La clave del valor a cargar.
 * @returns El valor guardado, o null si no se encuentra.
 */
const loadData = async (key: string): Promise<any> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Error cargando datos de AsyncStorage', e);
    return null;
  }
};

/**
 * Elimina un valor de AsyncStorage.
 * @param key La clave del valor a eliminar.
 */
const removeData = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('Error eliminando datos de AsyncStorage', e);
  }
};

// Exportamos las funciones para usarlas en otros lugares
export const storageService = {
  saveData,
  loadData,
  removeData,
};