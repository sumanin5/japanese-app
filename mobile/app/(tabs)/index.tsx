import React from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KanaChart } from "../../components/KanaChart";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <ScrollView
        contentContainerStyle={{
          padding: 8,
          paddingBottom: 20,
          width: "100%",
          maxWidth: 480,
          alignSelf: "center",
        }}
      >
        <KanaChart />
      </ScrollView>
    </SafeAreaView>
  );
}
