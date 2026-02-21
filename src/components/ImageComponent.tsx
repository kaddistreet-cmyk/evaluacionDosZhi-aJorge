import React from 'react';
import { Image, TouchableOpacity, StyleSheet } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';

interface Props {
    source: any;
    onPress: () => void;
}

export const ImageComponent = ({ source, onPress }: Props) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <Image
                source={source}
                style={stylesGlobal.image}
                resizeMode="cover"
            />
        </TouchableOpacity>
    );
};