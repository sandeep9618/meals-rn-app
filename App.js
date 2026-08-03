import { StatusBar } from "expo-status-bar";
import CategoryScreen from "./screens/CategoryScreen";
import MealsOverViewScreen from "./screens/MealsOverViewScreen";
import MealDetailsScreen from "./screens/MealDetailsScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import WelcomeScreen from "./screens/WelcomeScreen";
import UserScreen from "./screens/UserScreen";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FavoritedScreen from "./screens/FavoritedScreen";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tabs = createBottomTabNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Categories" component={CategoryScreen} />
      <Drawer.Screen name="Categories" component={FavoritedScreen} />
    </Drawer.Navigator>
  );
};

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <DrawerNavigator />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#351401" },
            headerTintColor: "white",
            contentStyle: {
              backgroundColor: "#3f2f25",
            },
          }}
        >
          <Stack.Screen
            name="Drawer"
            component={DrawerNavigator}
            // options={{
            //   title: "All Categories",
            // }}
          />
          <Stack.Screen name="MealsOverview" component={MealsOverViewScreen} />
          <Stack.Screen name="MealDetail" component={MealDetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

{
  /* <Drawer.Navigator
  initialRouteName="User"
  screenOptions={{
    headerStyle: {
      backgroundColor: "#3c0a6b",
    },
    headerTintColor: "white",
    drawerActiveBackgroundColor: "#f0e1ff",
    drawerActiveTintColor: "#3c0a6b",
    drawerStyle: { backgroundColor: "#ccc" },
  }}
>
  <Drawer.Screen
    name="Welcome"
    component={WelcomeScreen}
    options={{
      drawerLabel: "Welcome Screen",
      drawerIcon: ({ color, size }) => (
        <Ionicons name="home" color={color} size={size} />
      ),
    }}
  />
  <Drawer.Screen
    name="User"
    component={UserScreen}
    options={{
      drawerLabel: "User Screen",
      drawerIcon: ({ color, size }) => (
        <Ionicons name="person" color={color} size={size} />
      ),
    }}
  />
</Drawer.Navigator>; */
}

// <Tabs.Navigator>
//   <Tabs.Screen
//     name="Welcome"
//     component={WelcomeScreen}
//     options={{
//       tabBarIcon: ({ color, size }) => (
//         <Ionicons name="home" color={color} size={size} />
//       ),
//     }}
//   />
//   <Drawer.Screen
//     name="User"
//     component={UserScreen}
//     options={{
//       tabBarIcon: ({ color, size }) => (
//         <Ionicons name="home" color={color} size={size} />
//       ),
//     }}
//   />
// </Tabs.Navigator>
