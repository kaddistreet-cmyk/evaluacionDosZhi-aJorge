import React from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import { stylesGlobal } from '../theme/appTheme'
import { ButtonComponent } from '../components/ButtonComponent'
import { BodyComponent } from '../components/BodyComponent'

interface Props extends StackScreenProps<any, any> { };

export const Pantalla1Screen = ({ navigation }: Props) => {
    return (
        <View>
            <Text style={stylesGlobal.title}>BIENVENIDO</Text>
            <BodyComponent>
                <ButtonComponent
                    buttonText="Imagen 1"
                    onPress={() => navigation.navigate('Pantalla2')}
                />
                <ButtonComponent
                    buttonText="Imagen 2"
                    onPress={() => navigation.navigate('Pantalla3')}
                />
            </BodyComponent>
            <BodyComponent>
                <ButtonComponent
                    buttonText=">="
                    onPress={() => navigation.navigate('Pantalla4')}
                />
                <ButtonComponent
                    buttonText="<="
                    onPress={() => navigation.navigate('Pantalla5')}
                />
            </BodyComponent>

        </View>
    )
}
