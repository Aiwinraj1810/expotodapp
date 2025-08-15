import "react-native-reanimated";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import { TodoProvider } from "./context/TodoContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function _layout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });
  if (!loaded) return null;
  const queryClient = new QueryClient();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <QueryClientProvider client={queryClient}>
        <TodoProvider>
          <Stack>
            <Stack.Screen name="index" options={{ title: "Home" }} />
            <Stack.Screen name="profile" options={{ title: "Profilsse" }} />
            <Stack.Screen name="about" options={{ title: "About" }} />
            <Stack.Screen name="add" options={{ title: "Add Task" }} />
          </Stack>
          <StatusBar style="light" />
        </TodoProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
