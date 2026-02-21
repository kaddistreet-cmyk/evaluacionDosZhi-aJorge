import React, { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { stylesGlobal } from '../theme/appTheme'; // ajusta si es Theme

interface Props {
    children: ReactNode;
}

export const BodyComponent = ({ children }: Props) => {
    const { height } = useWindowDimensions();

    return (
        <View
            style={{
                ...stylesGlobal.container,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {children}
        </View>
    );
};