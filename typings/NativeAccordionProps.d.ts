/**
 * This file was generated from NativeAccordion.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue, NativeImage } from "mendix";

export interface NativeAccordionProps<Style> {
    name: string;
    style: Style[];
    title: ReactNode;
    content: ReactNode;
    expandIcon: DynamicValue<NativeImage>;
    collapseIcon: DynamicValue<NativeImage>;
}

export interface NativeAccordionPreviewProps {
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
    title: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    expandIcon: { type: "static"; imageUrl: string; } | { type: "dynamic"; entity: string; } | null;
    collapseIcon: { type: "static"; imageUrl: string; } | { type: "dynamic"; entity: string; } | null;
}
