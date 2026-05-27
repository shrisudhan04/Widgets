// NativeAccordion.tsx

import { ReactElement, ReactNode, useRef, useState } from "react";
import {
    TouchableOpacity,
    View,
    ViewStyle,
    Image,
    ImageStyle,
    ImageSourcePropType,
    Animated,
    LayoutAnimation,
    Platform,
    UIManager
} from "react-native";

import { DynamicValue, NativeImage } from "mendix";
import { mergeNativeStyles } from "@mendix/pluggable-widgets-tools";

// Enable smooth animation for Android
if (
    Platform.OS === "android" &&
    UIManager.setLayoutAnimationEnabledExperimental
) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export interface AccordionStyle {
    [key: string]: ViewStyle | ImageStyle;

    container: ViewStyle;
    headerContainer: ViewStyle;
    bodyContainer: ViewStyle;
    icon: ImageStyle;
}

export interface NativeAccordionProps<Style> {
    title?: ReactNode;
    content?: ReactNode;

    expandIcon?: DynamicValue<NativeImage>;

    style: Style[];
}

const defaultStyle: AccordionStyle = {
    container: {
        borderWidth: 1,
        borderColor: "#dcdcdc",
        borderRadius: 8,
        overflow: "hidden",
        marginBottom: 12
    },

    headerContainer: {
        backgroundColor: "#2c3e50",
        padding: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    bodyContainer: {
        backgroundColor: "#ffffff",
        padding: 15
    },

    icon: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    }
};

export function NativeAccordion({
    title,
    content,
    expandIcon,
    style
}: NativeAccordionProps<AccordionStyle>): ReactElement {
    const [expanded, setExpanded] = useState(false);

    // Initially rotated 180deg
    const rotateAnimation = useRef(new Animated.Value(0)).current;

    const styles = mergeNativeStyles(defaultStyle, style);

    const iconSource = expandIcon?.value as ImageSourcePropType;

    const toggleAccordion = (): void => {
        LayoutAnimation.configureNext(
            LayoutAnimation.Presets.easeInEaseOut
        );

        Animated.timing(rotateAnimation, {
            toValue: expanded ? 0 : 1,
            duration: 300,
            useNativeDriver: true
        }).start();

        setExpanded(!expanded);
    };

    // Collapsed = 180deg
    // Expanded = 0deg
    const rotate = rotateAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ["180deg", "0deg"]
    });

    return (
        <View style={styles.container}>
            {/* Header */}
            <TouchableOpacity
                style={styles.headerContainer}
                onPress={toggleAccordion}
                activeOpacity={0.8}
            >
                <View style={{ flex: 1 }}>
                    {title}
                </View>

                {iconSource ? (
                    <Animated.View
                        style={{
                            transform: [{ rotate }]
                        }}
                    >
                        <Image
                            source={iconSource}
                            style={styles.icon}
                        />
                    </Animated.View>
                ) : null}
            </TouchableOpacity>

            {/* Body */}
            {expanded && (
                <View style={styles.bodyContainer}>
                    {content}
                </View>
            )}
        </View>
    );
}