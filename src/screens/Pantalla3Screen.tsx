import React from 'react';
import { Text, View } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { BodyComponent } from '../components/BodyComponent';
import { ImageComponent } from '../components/ImageComponent';
import { stylesGlobal } from '../theme/appTheme';

interface Props extends StackScreenProps<any, any> { }

export const Pantalla3Screen = ({ navigation }: Props) => {
    return (
        <View>
            <Text style={stylesGlobal.title}>Imagen 2</Text>
            <BodyComponent>
                <ImageComponent
                    source={require('../../assets/dos.jpg')}
                    onPress={() => navigation.navigate('Pantalla4')}
                />
            </BodyComponent>
        </View>
    );
};