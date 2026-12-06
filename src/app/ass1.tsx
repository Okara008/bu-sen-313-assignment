import { FlatList, StyleSheet, Text, View, ScrollView } from "react-native";
import { Link } from "expo-router";
export default function ProfileScreen() {
	const data = Array.from({ length: 1000 }, (_, index) => index + 1);
	return (
		<View style={styles.container}>
			<Text style={styles.title}>List comparison</Text>
			<View style={styles.columns}>
				<View style={styles.panel}>
					<Text style={styles.panelTitle}>FlatList</Text>
					<FlatList
						data={data}
						keyExtractor={(item) => String(item)}
						renderItem={({ item }) => (
							<Text style={styles.item}>Item {item}</Text>
						)}
					/>
				</View>
				<View style={styles.panel}>
					<Text style={styles.panelTitle}>ScrollView</Text>
					<ScrollView>
						{data.map((item) => (
							<Text key={item} style={styles.item}>
								Item {item}
							</Text>
						))}
					</ScrollView>
				</View>
			</View>
			<Link href="/platform">platform</Link>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
	},
	title: { fontSize: 24, fontWeight: "600", marginBottom: 16 },
	columns: {
		flex: 1,
		flexDirection: "row",
		gap: 12,
		minHeight: 0,
	},
	panel: {
		flex: 1,
		minWidth: 0,
		minHeight: 0,
		borderWidth: 1,
		borderColor: "#d1d5db",
		borderRadius: 8,
		padding: 10,
	},
	panelTitle: {
		fontSize: 16,
		fontWeight: "600",
		paddingBottom: 8,
		marginBottom: 4,
		borderBottomWidth: 1,
		borderBottomColor: "#e5e7eb",
	},
	item: {
		paddingVertical: 6,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: "#e5e7eb",
	},
});
