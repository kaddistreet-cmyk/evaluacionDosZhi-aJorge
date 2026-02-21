import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { BodyComponent } from '../components/BodyComponent';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import { stylesGlobal } from '../theme/appTheme';

interface FormCompare {
    num1: string;
    num2: string;
}

export const Pantalla5Screen = () => {
    const [formCompare, setFormCompare] = useState<FormCompare>({
        num1: '',
        num2: ''
    });

    const [result, setResult] = useState<string>('');

    const handleChangeValue = (name: string, value: string): void => {
        setFormCompare({ ...formCompare, [name]: value });
    };

    const handleCompare = (): void => {
        const a = Number(formCompare.num1);
        const b = Number(formCompare.num2);

        if (a <= b) {
            setResult(`${a} es menor o igual que ${b}`);
        } else {
            setResult(`${a} NO es menor o igual que ${b}`);
        }
    };

    return (
        <View>
            <Text style={stylesGlobal.titleWelcome}>Formulario: Menor o igual</Text>

            <BodyComponent>
                <View style={stylesGlobal.containerInput}>
                    <InputComponent
                        placeholder="Número 1"
                        keyboardType="numeric"
                        handleChangeValue={handleChangeValue}
                        name="num1"
                    />

                    <InputComponent
                        placeholder="Número 2"
                        keyboardType="numeric"
                        handleChangeValue={handleChangeValue}
                        name="num2"
                    />
                </View>

                <ButtonComponent buttonText="<=" onPress={handleCompare} />

                <Text style={stylesGlobal.title}>{result}</Text>
            </BodyComponent>
        </View>
    );
};