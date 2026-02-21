import React from 'react';
import { Text, View } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { BodyComponent } from '../components/BodyComponent';
import { ImageComponent } from '../components/ImageComponent';
import { stylesGlobal } from '../theme/appTheme';

interface Props extends StackScreenProps<any, any> { }

export const Pantalla2Screen = ({ navigation }: Props) => {
    return (
        <View>
            <Text style={stylesGlobal.title}>Imagen 1</Text>
            <BodyComponent>
                <ImageComponent
                    source={require('../../assets/uno.jpg')}
                    onPress={() => navigation.navigate('Pantalla3')}
                />
            </BodyComponent>
        </View>
    );
};