import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import CategoryScreen from "./CategoryScreen";
import { StyleSheet } from "react-native";
import { LanguageProvider } from "./LanguageContext";

import { TouchableOpacity, Text } from "react-native";

import { useFonts } from "expo-font";

// const aiToolsData = [
//   /* ... your aiToolsData stays the same ... */
// ];

// const Tab = createBottomTabNavigator();

const AIToolsApp = () => {
  const [language, setLanguage] = React.useState("EN");

  const [fontsLoaded] = useFonts({
    // "Atma-Light": require("./assets/fonts/Atma/Atma-Light.ttf"),
    // "Atma-Bold": require("./assets/fonts/Atma/Atma-Bold.ttf"),
    "Hind-Siliguri": require("./assets/fonts/Hind_Siliguri/HindSiliguri-Regular.ttf"),
    "Hind-Siliguri-Bold": require("./assets/fonts/Hind_Siliguri/HindSiliguri-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            switch (route.name) {
              case "Content Writing":
                iconName = "document-text-outline";
                break;
              case "Video Editing":
                iconName = "videocam-outline";
                break;
              case "Image Processing":
                iconName = "image-outline";
                break;
              case "Coding":
                iconName = "code-slash-outline";
                break;
              case "Music Generation":
                iconName = "musical-notes-outline";
                break;
              default:
                iconName = "apps-outline";
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },

          headerRight: () => (
            <TouchableOpacity
              style={styles.languageToggle}
              onPress={() =>
                setLanguage((prev) => (prev === "EN" ? "BN" : "EN"))
              }
            >
              <Text
                style={[
                  styles.languageText,
                  language === "EN" && styles.activeEnglish,
                ]}
              >
                EN
              </Text>

              <Text style={styles.separator}> || </Text>

              <Text
                style={[
                  styles.languageText,
                  language === "BN" && styles.activeBangla,
                ]}
              >
                BN
              </Text>
            </TouchableOpacity>
          ),
          tabBarActiveTintColor: "#2563eb",
          tabBarInactiveTintColor: "#9ca3af",
          tabBarStyle: styles.tabBar,
          headerStyle: styles.header,
          headerTintColor: "#fff",
          headerTitleStyle: styles.headerTitle,
        })}
      >
        {aiToolsData.map((category) => (
          <Tab.Screen key={category.category} name={category.category}>
            {() => (
              <CategoryScreen tools={category.tools} language={language} />
            )}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  languageToggle: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#fff",
  },

  languageText: {
    fontWeight: "bold",
    fontSize: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },

  separator: {
    color: "#666",
    fontWeight: "bold",
  },

  activeEnglish: {
    backgroundColor: "#22c55e", // Green
    color: "#fff",
  },

  activeBangla: {
    backgroundColor: "#22c55e", // Green
    color: "#fff",
  },
  tabBar: {
    height: 65,
    paddingBottom: 8,
    paddingTop: 5,
    backgroundColor: "#ffffff",
    borderTopColor: "#e5e7eb",
    borderTopWidth: 1,
    elevation: 5,
  },
  header: {
    backgroundColor: "#2563eb",
  },
  headerTitle: {
    fontWeight: "bold",
    fontSize: 18,
  },
});

export default AIToolsApp;

const aiToolsData = [
  {
    category: "Content Writing",
    tools: [
      {
        name: "Jasper AI",
        name_bn: "জ্যাসপার এআই",

        description: "AI-powered content creation for blogs, ads, and more.",

        description_bn: "ব্লগ, বিজ্ঞাপন ও অন্যান্য কনটেন্ট তৈরির জন্য এআই টুল।",
      },
      {
        name: "Copy.ai",
        name_bn: "কপি এআই",
        description: "Generate marketing copy and content ideas.",
        description_bn: "মার্কেটিং কপি ও কনটেন্ট আইডিয়া তৈরির জন্য এআই টুল।",
        url: "https://www.copy.ai/",
      },
      {
        name: "Writesonic",
        name_bn: "রাইটসনিক",
        description: "AI for writing articles, emails, and social media posts.",
        description_bn:
          "আর্টিকেল, ইমেইল এবং সামাজিক যোগাযোগমাধ্যমের পোস্ট লেখার জন্য এআই টুল।",
        url: "https://writesonic.com/",
      },
    ],
  },
  {
    category: "Video Editing",
    tools: [
      {
        name: "Runway",
        name_bn: "রানওয়ে",
        description: "AI-powered video editing and generation.",
        description_bn: "এআই-চালিত ভিডিও সম্পাদনা ও ভিডিও তৈরির টুল।",
        url: "https://runwayml.com/",
      },
      {
        name: "Synthesia",
        name_bn: "সিন্থেসিয়া",
        description: "Create professional videos with AI avatars.",
        description_bn: "এআই অ্যাভাটার ব্যবহার করে পেশাদার ভিডিও তৈরি করুন।",
        url: "https://www.synthesia.io/",
      },
      {
        name: "Descript",
        name_bn: "ডেস্ক্রিপ্ট",
        description: "AI-driven video and audio editing with transcription.",
        description_bn:
          "ট্রান্সক্রিপশনসহ এআই-নির্ভর ভিডিও ও অডিও সম্পাদনার টুল।",
        url: "https://www.descript.com/",
      },
    ],
  },
  {
    category: "Image Processing",
    tools: [
      {
        name: "MidJourney",
        name_bn: "মিডজার্নি",
        description: "Generate high-quality AI art from text prompts.",
        description_bn: "টেক্সট নির্দেশনা থেকে উচ্চমানের এআই চিত্র তৈরি করে।",
        url: "https://www.midjourney.com/",
      },
      {
        name: "DALL·E",
        name_bn: "ডাল-ই",
        description: "Create unique images from text descriptions.",
        description_bn: "লিখিত বর্ণনা থেকে অনন্য ছবি তৈরি করার এআই টুল।",
        url: "https://openai.com/dall-e",
      },
      {
        name: "Canva AI",
        name_bn: "ক্যানভা এআই",
        description: "AI-enhanced design tools for images and graphics.",
        description_bn: "ছবি ও গ্রাফিক ডিজাইনের জন্য এআই-সমৃদ্ধ ডিজাইন টুল।",
        url: "https://www.canva.com/",
      },
    ],
  },
  {
    category: "Coding",
    tools: [
      {
        name: "GitHub Copilot",
        name_bn: "গিটহাব কোপাইলট",
        description: "AI-powered code suggestions and autocompletion.",
        description_bn:
          "এআই-চালিত কোড সাজেশন ও স্বয়ংক্রিয় কোড সম্পূর্ণকরণ টুল।",
        url: "https://github.com/features/copilot",
      },
      {
        name: "Replit",
        name_bn: "রেপলিট",
        description: "Collaborative coding with AI assistance.",
        description_bn: "এআই সহায়তাসহ সমন্বিতভাবে কোডিং করার প্ল্যাটফর্ম।",
        url: "https://replit.com/",
      },
      {
        name: "Tabnine",
        name_bn: "ট্যাবনাইন",
        description: "AI code completion for multiple languages.",
        description_bn: "বিভিন্ন প্রোগ্রামিং ভাষার জন্য এআই কোড কমপ্লিশন টুল।",
        url: "https://www.tabnine.com/",
      },
      {
        name: "Grok",
        name_bn: "গ্রোক",
        description:
          "AI assistant for answering questions and providing insights.",
        description_bn:
          "প্রশ্নের উত্তর ও বিভিন্ন বিষয়ে তথ্য প্রদানের এআই সহকারী।",
        url: "https://x.ai/grok",
      },
      {
        name: "Codeium",
        name_bn: "কোডিয়াম",
        description: "AI-powered code suggestions for developers.",
        description_bn: "ডেভেলপারদের জন্য এআই-চালিত কোড সাজেশন প্রদানকারী টুল।",
        url: "https://codeium.com/",
      },
      {
        name: "DeepCode",
        name_bn: "ডিপকোড",
        description: "AI-driven code review and bug detection.",
        description_bn: "এআই-নির্ভর কোড রিভিউ ও বাগ শনাক্তকরণ টুল।",
        url: "https://www.deepcode.ai/",
      },
    ],
  },
];

const Tab = createBottomTabNavigator();
