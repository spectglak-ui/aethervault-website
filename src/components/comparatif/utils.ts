import type { CSSProperties } from "react";

/** Typage des variables CSS personnalisées : style={vars({ "--pc": color })}. */
export const vars = (o: Record<string, string | number>): CSSProperties => o as CSSProperties;
export const fmt1 = (n: number): string => n.toFixed(1).replace(".", ",");
export const pad2 = (n: number): string => String(n).padStart(2, "0");
