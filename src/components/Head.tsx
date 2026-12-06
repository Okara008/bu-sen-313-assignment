import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Head = () => {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Stock Market</Text>
		</View>
	);
};

export default Head;

const styles = StyleSheet.create({
	container: {
        position: 'fixed',
		backgroundColor: "#273731",
		borderRadius: 10,
		paddingHorizontal: 20,
		paddingVertical: 18,
		alignItems: "flex-start",
		justifyContent: "center",
		borderLeftWidth: 5,
		borderLeftColor: "#6FCF97",
		shadowColor: "#0F172A",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.12,
		shadowRadius: 8,
		elevation: 3,

	},
	title: {
		color: "#FBF3EB",
		fontSize: 22,
		fontWeight: "700",
		textAlign: "left",
	},
});
