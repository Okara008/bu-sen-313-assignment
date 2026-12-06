import { Image, StyleSheet, Text, View } from "react-native";
import FLOWER from "../../assets/pics/coin-flower.png";
import ChevronDoubleUp from "./ChevronDoubleUp";

export default function () {
	return (
		<View style={styles.container}>
			<View style={{ gap: 6 }}>
				<View style={styles.tag}>
					<ChevronDoubleUp />

					<Text style={{ fontSize: 10, color: "#6FCF97" }}>
						5.041% aggregated increase
					</Text>
				</View>
				<Text style={{ color: "#FBF3EB" }}>Total investment</Text>
				<Text
					style={{
						fontSize: 20,
						fontWeight: "700",
						color: "#FBF3EB",
					}}
				>
					$4,251.56
				</Text>
			</View>

			<Image source={FLOWER} style={styles.img} alt="Coins" />
		</View>
	);
}

let styles = StyleSheet.create({
	container: {
		backgroundColor: "#273731",
		borderRadius: 20,
		padding: 15,
		flexDirection: "row",
		justifyContent: "space-between",
	},
	tag: {
		backgroundColor: "#FBF3EB26",
		padding: 5,
		borderRadius: 30,
		width: "fit-content",
		alignSelf: "flex-start",
		alignItems: "center",
		flexDirection: "row",
	},
	img: {
		width: 100,
		height: "100%",
		objectFit: "cover",
	},
});
