import { StyleSheet, Text, View } from "react-native";
import Svg, { Polyline } from "react-native-svg";

function ChevronDoubleUp() {
	return (
		<Svg
			width={15}
			height={10}
			viewBox="0 0 24 24"
			fill="none"
			preserveAspectRatio="none"
		>
			<Text>{" "}</Text>
			<Polyline
				points="7 18 12 11 17 18"
				stroke="#6FCF97"
				strokeWidth={2}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<Polyline
				points="7 11 12 4 17 11"
				stroke="#6FCF97"
				strokeWidth={2}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</Svg>
	);
}

export default ChevronDoubleUp;

const styles = StyleSheet.create({});
