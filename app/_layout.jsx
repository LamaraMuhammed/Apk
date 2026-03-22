import { View, Text, TouchableOpacity } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Foundation } from '@expo/vector-icons';

// SCREENS
import HomeScreen from "./new_home";
import SettingScreen from "./setting";
import CustomizationScreen from "./customization";
import AboutScreen from "./about";
import { SafeAreaView } from "react-native-safe-area-context";


// Custom Header Component
const CustomHeader = ({ navigation, title }) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#000",
      padding: 15,
      elevation: 4, // Adds shadow for Android
      shadowColor: "#000", // Adds shadow for iOS
      shadowOpacity: 0.2,
      shadowRadius: 3,
    }}
  >
    <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
      <Foundation name="graph-horizontal" size={28} color="#fff" />
    </TouchableOpacity>
    <Text style={{ color: "#fff", fontSize: 20, margin: "auto", transform: "translateX(-10px)", fontWeight: '900' }}>{title}</Text>
  </View>
);

// Drawer Navigator
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
      <Drawer.Navigator
        screenOptions={{
          drawerStyle: {
            backgroundColor: "#000000", // Drawer background
            width: "85%",
          },
          drawerItemStyle: {
            marginVertical: 5, // Spacing between items
            borderRadius: 10, // Rounded corners
            padding: 5, // Padding inside items
          },
          drawerActiveBackgroundColor: "#2e2e4d", // Background color when active
          drawerActiveTintColor: "#fff", // Text color when active
          drawerInactiveTintColor: "#ccc", // Text color when inactive
          header: ({ navigation }) => (
            <CustomHeader navigation={navigation} title="OyaC" />
          ),
        }}
      >
        <Drawer.Screen
          name="home"
          component={HomeScreen}
          options={{
            header: ({ navigation }) => (
              <CustomHeader navigation={navigation} title="OyaC" />
            ),
          }}
        />
        <Drawer.Screen
          name="Settings"
          component={SettingScreen}
          options={{
            header: ({ navigation }) => (
              <CustomHeader navigation={navigation} title="Settings" />
            ),
            // headerShown: false,
          }}
        />
        <Drawer.Screen
          name="Customization"
          component={CustomizationScreen}
          options={{
            header: ({ navigation }) => (
              <CustomHeader navigation={navigation} title="Customization" />
            ),
          }}
        />
        <Drawer.Screen
          name="About"
          component={AboutScreen}
          options={{
            header: ({ navigation }) => (
              <CustomHeader navigation={navigation} title="About" />
            ),
          }}
        />
      </Drawer.Navigator>
    </SafeAreaView>
  );
}
