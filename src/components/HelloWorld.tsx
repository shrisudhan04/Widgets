// HelloWorld.tsx

import { ReactElement } from "react";
import { Text, View, ViewStyle, TextStyle } from "react-native";
import { mergeNativeStyles } from "@mendix/pluggable-widgets-tools";

export interface CustomStyle {
    [key: string]: ViewStyle | TextStyle;

    container: ViewStyle;
    label: TextStyle;
}

export interface HelloWorldProps {
    name?: string;
    style: CustomStyle[];
}

const defaultStyle: CustomStyle = {
    container: {
        padding: 15,
        backgroundColor: "#2c3e50",
        borderRadius: 8
    },

    label: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600"
    }
};

export function HelloWorld({
    name,
    style
}: HelloWorldProps): ReactElement {
    const styles = mergeNativeStyles(defaultStyle, style);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                Hello {name || "World"}
            </Text>
        </View>
    );
}