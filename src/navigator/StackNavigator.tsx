
import { Pantalla5Screen } from '../screens/Pantalla5Screen';
import { Pantalla1Screen } from '../screens/Pantalla1Screen';
import { Pantalla2Screen } from '../screens/Pantalla2Screen';
import { Pantalla3Screen } from '../screens/Pantalla3Screen';
import { Pantalla4Screen } from '../screens/Pantalla4Screen';
import { createStackNavigator } from '@react-navigation/stack';


const Stack = createStackNavigator();

export const StackNavigator = () => {
    return (
        <Stack.Navigator initialRouteName='Pantalla1'
            screenOptions={{
                cardStyle: {
                    backgroundColor: 'white'
                },
                //headerShown: false,
                headerStyle: {
                    elevation: 10
                }
            }}>
            <Stack.Screen name="Pantalla1" options={{ title: '' }} component={Pantalla1Screen} />
            <Stack.Screen name="Pantalla2" options={{ title: '' }} component={Pantalla2Screen} />
            <Stack.Screen name="Pantalla3" options={{ title: '' }} component={Pantalla3Screen} />
            <Stack.Screen name="Pantalla4" options={{ title: '' }} component={Pantalla4Screen} />
            <Stack.Screen name="Pantalla5" options={{ title: '' }} component={Pantalla5Screen} />
        </Stack.Navigator>
    );
}