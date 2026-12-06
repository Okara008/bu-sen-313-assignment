import { ImageBackground, StyleSheet, Text, View } from "react-native";
import IMG from "../../../assets/pics/image-background.png";

export default function HomeScreen() {
	return (
		<View style={styles.container}>
			<ImageBackground
				source={IMG}
				resizeMode="cover"
				style={styles.image}
			>
				<Text style={styles.text} >Creating energy hurricanes in the {"\n"}environment.</Text>
			</ImageBackground>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: "center", justifyContent: "center" },
	image: {
		flex: 1,
		alignItems: "flex-start",
		justifyContent: "flex-end",
		width: '100%',
	},
	text: {
		fontSize: 45, 
		fontWeight: "900",
		width: '85%',
		color: 'white',
		paddingLeft: 10,
		paddingBottom: 30,
	},
});
