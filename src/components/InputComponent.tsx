import React from 'react';
import { TextInput, KeyboardTypeOptions } from 'react-native';

interface Props {
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
    handleChangeValue: (name: string, value: string) => void;
    name: string;
}

export const InputComponent = ({
    placeholder,
    keyboardType,
    handleChangeValue,
    name,
}: Props) => {
    return (
        <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType}
            onChangeText={(value) => handleChangeValue(name, value)}
        />
    );
};