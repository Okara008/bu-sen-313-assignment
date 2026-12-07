import { StyleSheet, Text, View, Platform } from "react-native";

export default function SettingsScreen() {
	return (
		<View
			style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
		>
			<View style={styles.card}>
				<Text style={styles.title}>Platform</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		alignItems: "center",
		justifyContent: "center",
		width: 200,
		height: 200,

		maxHeight: 200,
		marginInline: "auto",
		borderStyle: "solid",
		borderWidth: 3,

		backgroundColor: "#fff",
		borderRadius: 12,

		...(Platform.OS == "ios"
			? {
					shadowColor: "#000",
					shadowOffset: { width: 0, height: 2 },
					shadowOpacity: 0.2,
					shadowRadius: 6,
				}
			: {
					elevation: 5,
				}),
	},
	title: { fontSize: 24, fontWeight: "600" },
});
