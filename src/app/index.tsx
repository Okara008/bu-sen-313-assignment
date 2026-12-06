import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const assignments = [
	{ title: "Assignment 1", route: "/ass1", color: "#2563EB" },
	{ title: "Assignment 2", route: "/ass2", color: "#7C3AED" },
	{ title: "Assignment 3", route: "/ass3", color: "#DB2777" },
	{ title: "Assignment 4", route: "/ass4", color: "#0891B2" },
] as const;

export default function Index() {
	return (
		<SafeAreaView style={styles.safeArea}>
			<ScrollView contentContainerStyle={styles.container}>
				<View style={styles.header}>
					<Text style={styles.eyebrow}>
						MOBILE APPLICATION ASSIGNMENTS
					</Text>
				</View>

				<View style={styles.links}>
					{assignments.map((assignment, index) => (
						<Link
							key={assignment.route}
							href={assignment.route}
							asChild
						>
							<Pressable
								style={({ pressed }) => [
									styles.link,
									{ backgroundColor: assignment.color },
									pressed && styles.pressed,
								]}
							>
								<Text style={[styles.linkText, {backgroundColor: assignment.color}]}>
									{assignment.title}
								</Text>
							</Pressable>
						</Link>
					))}
				</View>

			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		backgroundColor: "#F5F7FB",
	},
	container: {
		flexGrow: 1,
		paddingHorizontal: 20,
		paddingTop: 32,
		paddingBottom: 40,
	},
	header: {
		marginBottom: 28,
	},
	eyebrow: {
		color: "black",
		fontSize: 20,
		fontWeight: '900',
		letterSpacing: 1.8,
		marginBottom: 8,
	},
	links: {
		gap: 20,
	},
	link: {
		minHeight: 78,
		borderRadius: 16,
		borderLeftWidth: 5,
		borderWidth: 1,
		borderColor: "#D7E0EE",
		backgroundColor: "#FFFFFF",
		alignItems: "center",
		flexDirection: "row",
		paddingHorizontal: 18,
		shadowColor: "#0F172A",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.12,
		shadowRadius: 10,
		elevation: 4,
	},
	pressed: {
		transform: [{ scale: 0.98 }],
		opacity: 0.75,
	},
	linkText: {
		flex: 1,
		color: "white",
		fontSize: 18,
		fontWeight: "700",
		padding: 10,
		borderRadius: 15
	},
});
