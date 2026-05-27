import { ReactElement } from "react";
import { View, TouchableOpacity, StyleSheet, ViewStyle } from "react-native";

import { Style } from "@mendix/pluggable-widgets-tools";
import { CustomToggleProps } from "../typings/CustomToggleProps";

export interface CustomStyle extends Style {
    container: ViewStyle;
}

export function CustomToggle({
    style,
    sampleText
}: CustomToggleProps<CustomStyle>): ReactElement {

    const handleClick = () => {
        if (sampleText) {
            sampleText.setValue(!sampleText.value);
        }
    };

    const isOn = sampleText?.value ?? false;

    return (
        <TouchableOpacity onPress={handleClick} activeOpacity={0.8}>
            <View
                style={[
                    styles.toggle,
                    isOn ? styles.on : styles.off,
                    ...(style ? style.map(s => s.container) : [])
                ]}
            >
                <View style={[styles.knob, isOn && styles.knobOn]} />
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    toggle: {
        width: 60,
        height: 30,
        borderRadius: 30,
        justifyContent: "center",
        padding: 2
    },
    on: {
        backgroundColor: "#5392E0"
    },
    off: {
        backgroundColor: "#ccc"
    },
    knob: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: "#ffffff"
    },
    knobOn: {
        alignSelf: "flex-end"
    }
});