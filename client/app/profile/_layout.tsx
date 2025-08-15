import { Stack } from "expo-router";
export default function _layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown : false }} />
      <Stack.Screen name="personal" options={{ title: "Personal", headerShown : false }} />
      <Stack.Screen name="bookings" options={{ title: "Booksings" , headerShown : false }} />
    </Stack>
  );
}

