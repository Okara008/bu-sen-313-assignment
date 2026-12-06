import React from "react";
import { useColorScheme } from "react-native";

interface Colors {
	background: string;
	surface: string;
	card: string;
	text: string;
	textMuted: string;
	primary: string;
	primaryPressed: string;
	border: string;
	danger: string;
	success: string;
}

export const lightColors: Colors = {
	background: "#F7F8FA",
	surface: "#FFFFFF",
	card: "#FFFFFF",
	text: "#1A1A1A",
	textMuted: "rgba(0,0,0,0.6)",
	primary: "#6FCF97",
	primaryPressed: "#3F9C63",
	border: "#E5E7EB",
	danger: "#EF5350",
	success: "#2E7D32",
};

export const darkColors: Colors = {
	background: "#0F1115",
	surface: "#171A21",
	card: "#1E222B",
	text: "#F5F7FA",
	textMuted: "rgba(255,255,255,0.6)",
	primary: "#6FCF97",
	primaryPressed: "#57B87F",
	border: "#2A2F3A",
	danger: "#EF5350",
	success: "#66BB6A",
};


export const spacing = { sm: 8, md: 16, lg: 24 };
export const radius = { md: 12, lg: 20 };

export const useTheme = () => {
	const dark = useColorScheme() === "dark";
	return { colors: dark ? darkColors : lightColors, spacing, radius };
};