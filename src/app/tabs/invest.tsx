import Header from "@/components/header";
import Section from "@/components/Section";
import {
	Image,
	Pressable,
	ScrollView,
	StatusBar,
	StyleSheet,
	View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import IMG1 from "../../../assets/pics/image1.png";
import IMG2 from "../../../assets/pics/image2.png";
import IMG3 from "../../../assets/pics/image3.png";
import IMG4 from "../../../assets/pics/image4.png";
import INFO from "../../../assets/pics/information.png";
import MAP from "../../../assets/pics/map.png";
import { availableStockMockData } from "@/data/availableStockMockData";
import Head from "@/components/Head";

export default function HomeScreen() {
	const insets = useSafeAreaInsets();
	return (
		<View
		style={[
			styles.container,
			{
				paddingTop: insets.top,
				paddingBottom: insets.bottom,
			},
		]}
		>
		<Head />
			<ScrollView>
				<StatusBar barStyle="light-content" />
				<Pressable>
					<Image source={INFO} style={styles.icon} />
				</Pressable>

				<Header />

				<View style={{ borderRadius: 20 }}>
					<Image source={MAP} alt="Map" style={styles.map} />
				</View>

				<Section
					title="Available Stock"
					data={availableStockMockData}
				/>

				<Section
					title="Active investments"
					data={availableStockMockData}
				/>
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	icon: {
		width: 30,
		height: 30,
		textAlign: "end",
		marginLeft: "auto",
		marginBlock: 10,
	},
	container: {
		// paddingBlock: 40,
		paddingInline: 10,
		backgroundColor: "#0C100F",
		flex: 1,
	},
	title: {
		fontSize: 24,
		fontWeight: "600",
	},
	map: {
		marginTop: 20,
	},
});
