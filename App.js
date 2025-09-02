import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Tela1 from './src/telas/Tela1';
import Tela2 from './src/telas/Tela2';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Tela1">
        <Stack.Screen 
          name="Tela1" 
          component={Tela1} 
          options={{ title: 'Página Inicial' }}
        />
        <Stack.Screen 
          name="Tela2" 
          component={Tela2} 
          options={{ title: 'Segunda Página' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
