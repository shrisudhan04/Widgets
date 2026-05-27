import { ReactElement, ReactNode } from "react";
import { View } from "react-native";

import { mergeNativeStyles } from "@mendix/pluggable-widgets-tools";

import { CustomStyle } from "../Carosal";

export interface HelloWorldProps {
    count: number;
    content?: ReactNode;
    style: CustomStyle[];
}

const defaultStyle: CustomStyle = {
    container: {}
};

export function HelloWorld({
    count,
    content,
    style
}: HelloWorldProps): ReactElement {

    const styles = mergeNativeStyles(defaultStyle, style);

    const items: ReactElement[] = [];

    for (let i = 0; i < count; i++) {
        items.push(
            <View
                key={i}
                style={[
                    {
                        marginVertical: 10,
                        padding: 10,
                        borderWidth: 1,
                        borderColor: "#cccccc",
                        borderRadius: 8
                    },
                    styles.container
                ]}
            >
                {content}
            </View>
        );
    }

    return <View>{items}</View>;
}