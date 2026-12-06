import {
	Image,
	ImageSourcePropType,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import Svg, { Polyline } from "react-native-svg";
import ChevronDoubleUp from "./ChevronDoubleUp";

interface propTypes {
	title: string;
	data: {
		img: ImageSourcePropType[];
		cardTitle: string[];
		profit: number[];
		month: number[];
		percentage: number[];
	};
}

function ChevronSingleRight() {
	return (
		<Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
			<Polyline
				points="9 6 15 12 9 18"
				stroke="#FBF3EB"
				strokeWidth={2}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</Svg>
	);
}

const Section = ({ title, data }: propTypes) => {
	let { img } = data;
	let { cardTitle } = data;
	let { month } = data;
	let { percentage } = data;
	let { profit } = data;


	return (
		<View style={styles.container}>
			<View style={styles.titleContainer}>
				<Text
					style={{ color: "#FBF3EB", fontWeight: 700, fontSize: 19 }}
				>
					{title}
				</Text>

				<Pressable
					style={({ pressed }) => [
						styles.seeAllContainer,
						{ backgroundColor: pressed ? "#1e2925c0" : "#1E2925" },
					]}
				>
					<Text style={{ color: "#FBF3EB" }}>See All</Text>
					<ChevronSingleRight />
				</Pressable>
			</View>

			<ScrollView horizontal>
				<View style={styles.cardContainer}>
					{month.map((month, i) => (
						<View style={styles.card} key={i}>
							<Image source={img[i]} style={styles.img} />
							<View>
								<View
									style={{
										flexDirection: "row",
										justifyContent: "space-between",
										marginBlock: 5,
										alignItems: "baseline",

										marginBottom: 10,
									}}
								>
									<Text style={{ color: "white", fontSize: 18 }}>
										{cardTitle[i]}
									</Text>

									<View style={styles.tag}>
										<ChevronDoubleUp />

										<Text
											style={{
												fontSize: 8,
												color: "#6FCF97",
											}}
										>
											{profit[i]}
										</Text>
									</View>
								</View>
								<Text style={{ color: "rgb(251, 243, 235)" }}>
									<Text style={{ fontWeight: 800 }}>
										{percentage[i]}%
									</Text>
									<Text
										style={{
											fontWeight: 100,
											fontSize: 12,
											color: "rgba(251, 243, 235, .6)",
										}}
									>
										{" "}
										returns in {month} months{" "}
									</Text>
								</Text>
							</View>
						</View>
					))}
				</View>
			</ScrollView>
		</View>
	);
};

export default Section;

const styles = StyleSheet.create({
	container: {
		marginTop: 30,
	},
	titleContainer: {
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row",
	},
	seeAllContainer: {
		flexDirection: "row",
		backgroundColor: "#1E2925",
		borderRadius: 30,
		paddingInline: 10,
		paddingBlock: 5,
	},
	cardContainer: {
		flexDirection: "row",
		gap: 15,
	},
	card: {
		borderRadius: 10,
		padding: 10,
		backgroundColor: "#141B18E5",
	},
	img: {
		borderRadius: 10,
		width: 150,
		height: 120,
		objectFit: "cover",
	},
	tag: {
		backgroundColor: "#FBF3EB26",
		padding: 3,
		borderRadius: 30,
		width: "fit-content",
		// alignSelf: "flex-start",
		alignItems: "center",
		flexDirection: "row",
	},
});
