import { ReactElement, useState } from "react";

import {
    Dimensions,
    ScrollView,
    View,
    ViewStyle,
    NativeSyntheticEvent,
    NativeScrollEvent
} from "react-native";

import { Style } from "@mendix/pluggable-widgets-tools";

import { CarosalProps } from "../typings/CarosalProps";

const screenWidth = Dimensions.get("window").width;
const horizontalPadding = 6;
const cardWidth = screenWidth - horizontalPadding * 2;

export interface CustomStyle extends Style {
    container: ViewStyle;
}

export function Carosal({
    container1,
    container2,
    style
}: CarosalProps<CustomStyle>): ReactElement {

    const [activeIndex, setActiveIndex] = useState(0);

    const onScroll = (
        event: NativeSyntheticEvent<NativeScrollEvent>
    ): void => {

        const slide = Math.round(
            event.nativeEvent.contentOffset.x / cardWidth
        );

        setActiveIndex(slide);
    };

    return (
        <View>

            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
                contentContainerStyle={{
                    paddingHorizontal: horizontalPadding
                }}
            >

                {/* Card 1 */}
                <View
                    style={[
                        {
                            width: cardWidth
                        },
                        style?.[0]?.container
                    ]}
                >
                    {container1}
                </View>

                {/* Card 2 */}
                <View
                    style={[
                        {
                            width: cardWidth
                        },
                        style?.[0]?.container
                    ]}
                >
                    {container2}
                </View>

            </ScrollView>

            {/* Pagination Dots */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    marginTop: 5
                }}
            >

                <View
                    style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        marginHorizontal: 5,
                        backgroundColor:
                            activeIndex === 0 ? "#5392E0" : "#9bc2f3"
                    }}
                />

                <View
                    style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        marginHorizontal: 5,
                        backgroundColor:
                            activeIndex === 1 ? "#5392E0" : "#9bc2f3"
                    }}
                />

            </View>

        </View>
    );
}