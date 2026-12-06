import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const home = () => {
	return (
		<View
			style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
		>
			<Link href="/" style={{ fontSize: 20, textDecorationLine: 'underline', color: 'blue' }}>
				Go home
			</Link>
		</View>
	);
};

export default home;

const styles = StyleSheet.create({});
