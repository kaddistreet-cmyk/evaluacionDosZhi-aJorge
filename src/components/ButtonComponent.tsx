import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';

interface Props {
    buttonText: string;
    onPress: () => void;
}

export const ButtonComponent = ({
    buttonText,
    onPress,

}: Props) => {
    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
        >
            <Text style={stylesGlobal.button}>
                {buttonText}
            </Text>
        </TouchableOpacity>
    );
};
