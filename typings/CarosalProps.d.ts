/**
 * This file was generated from Carosal.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";

export interface CarosalProps<Style> {
    name: string;
    style: Style[];
    container1: ReactNode;
    container2: ReactNode;
}

export interface CarosalPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    container1: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    container2: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
}
