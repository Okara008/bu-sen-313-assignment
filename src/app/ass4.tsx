import { FlatList, StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";
import { useTheme } from "@/data/theme";

import { lightColors, darkColors } from "@/data/theme";
import { useColorScheme } from "react-native";

export default function ProfileScreen() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Theme Component</Text>
			<Card />
		</View>
	);
}

function Card() {
	const colorScheme = useColorScheme();
	const isDark = colorScheme === "dark";

	return (
		<View
			style={[
				styles.panel,
				{
					backgroundColor: isDark
						? darkColors.background
						: lightColors.background,
				},
			]}
		>
			<Text
				style={[{ color: isDark ? darkColors.text : lightColors.text }]}
			>
				Current theme: {colorScheme}
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
		backgroundColor: "grey",
	},
	title: { fontSize: 24, fontWeight: "600", marginBottom: 16 },
	columns: {
		flex: 1,
		flexDirection: "row",
		gap: 12,
		minHeight: 0,
	},
	panel: {
		borderRadius: 8,
		padding: 10,
	},
});
