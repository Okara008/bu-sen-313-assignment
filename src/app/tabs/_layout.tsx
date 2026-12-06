import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: "#ffffff",
				tabBarInactiveTintColor: "#ffffff",
				tabBarStyle: { backgroundColor: "#000000" },
			}}
		>
			<Tabs.Screen
				name="home"
				options={{
					title: "Home",
					tabBarIcon: ({ focused, size }) => (
						<MaterialCommunityIcons
							name={focused ? "home" : "home-outline"}
							size={size}
							color="#ffffff"
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="energy"
				options={{
					title: "Energy",
					tabBarIcon: ({ focused, size }) => (
						<MaterialCommunityIcons
							name={focused ? "lightning-bolt" : "lightning-bolt-outline"}
							size={size}
							color="#ffffff"
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="invest"
				options={{
					title: "Invest",
						tabBarIcon: ({ focused, size }) => (
						<MaterialCommunityIcons
							name={focused ? "pine-tree-variant" : "pine-tree-variant-outline"}
							size={size}
							color="#ffffff"
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="feed"
				options={{
					title: "Feed",
						tabBarIcon: ({ focused, size }) => (
						<MaterialCommunityIcons
							name={focused ? "newspaper-variant" : "newspaper-variant-outline"}
							size={size}
							color="#ffffff"
						/>
					),
				}}
			/>
		</Tabs>
	);
}
