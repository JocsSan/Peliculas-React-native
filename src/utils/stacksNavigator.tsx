import React from "react";
import { RootStackParamList } from "./rootStacksParams";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PeliculaDetail from "../components/detallePelis";
import PeliculasPopulares from "../components/pelisPopulares";
const Stack = createNativeStackNavigator<RootStackParamList>();

class StacksNavigator extends React.Component {
  render() {
    return (
      <Stack.Navigator 
      initialRouteName="PeliculasPopulares"
      screenOptions={{ headerShown: true }}>
        <Stack.Screen name="PeliculasPopulares" component={PeliculasPopulares} />
        <Stack.Screen name="PeliculaDetail" component={PeliculaDetail} />
       
      </Stack.Navigator>
    );
  }
}

export default StacksNavigator;