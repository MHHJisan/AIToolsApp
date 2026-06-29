import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  Alert,
  StyleSheet,
} from "react-native";

const CategoryScreen = ({ tools, language }) => {
  // const [fontsLoaded] = useFonts({
  //   "Atma-Light": require("./assets/fonts/Atma/Atma-Light.ttf"),
  // });

  // if (!fontsLoaded) {
  //   return null;
  // }
  const openLink = async (url) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "Unable to open this URL");
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred while opening the URL");
    }
  };

  const renderTool = ({ item }) => (
    <TouchableOpacity
      style={styles.toolCard}
      onPress={() => openLink(item.url)}
      activeOpacity={0.85}
    >
      <View style={styles.toolContent}>
        <Text style={[styles.toolName, language === "BN" && styles.banglaText]}>
          {language === "EN" ? item.name : item.name_bn || item.name}
        </Text>

        <Text
          style={[
            styles.toolDescription,
            language === "BN" && styles.banglaText,
          ]}
        >
          {language === "EN"
            ? item.description
            : item.description_bn || item.description}
        </Text>
        <TouchableOpacity onPress={() => openLink(item.url)}>
          <Text
            style={[styles.toolUrl, language === "BN" && styles.banglaText]}
          >
            {language === "EN" ? "Visit Website →" : "ভিজিট করুন →"}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={tools}
        renderItem={renderTool}
        keyExtractor={(item, index) => item.name + index}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  listContainer: {
    padding: 16,
  },
  toolCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 10,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  toolContent: {
    flex: 1,
  },
  toolName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e3a8a",
    marginBottom: 6,
  },
  toolDescription: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 10,
  },
  toolUrl: {
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
  },
  banglaText: {
    fontSize: 16,
    fontWeight: "600",
    // fontFamily: "Atma-Bold", // Ensure you have this font or replace with a suitable Bangla font
    fontFamily: "Hind-Siliguri-Bold", // Ensure you have this font or replace with a suitable Bangla font
  },
});

export default CategoryScreen;
