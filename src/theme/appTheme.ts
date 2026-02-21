import { StyleSheet } from "react-native";
import { PRIMARY_COLOR, QUATERNARY_COLOR, SECONDARY_COLOR, TERTIARY_COLOR } from "../commons/constants";

export const stylesGlobal = StyleSheet.create({
    title: {
        color: PRIMARY_COLOR,
        fontSize: 25,
        paddingHorizontal: 30,
        paddingTop: 70,
        fontWeight: 'bold',
        alignItems: "center"
    },
    container: {
        flexDirection: "row",
        backgroundColor: SECONDARY_COLOR,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        paddingHorizontal: 30,
        paddingTop: 10
    },
    titleWelcome: {
        fontSize: 17,
        fontWeight: 'bold'
    },
    input: {
        backgroundColor: QUATERNARY_COLOR,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginVertical: 7
    },
    containerInput: {
        marginVertical: 10,

    },
    button: {
        backgroundColor: TERTIARY_COLOR,
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 5,
        opacity: 2,
    },
    buttonText: {
        color: SECONDARY_COLOR,
        textAlign: 'center',
        fontSize: 15,
        fontWeight: 'bold'
    }, image: {
        width: 250,
        height: 250,
        borderRadius: 15,
    }
})