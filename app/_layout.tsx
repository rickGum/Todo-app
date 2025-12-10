import { ThemeProvider } from "@/hooks/useTheme";
import { Stack } from "expo-router";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useEffect, useMemo } from "react";

export default function RootLayout() {
  const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;

  useEffect(() => {
    console.log("ENV inside component:", convexUrl);

    if (!convexUrl) {
      console.warn(
        "EXPO_PUBLIC_CONVEX_URL is missing. The app will not be able to connect to Convex."
      );
    }
  }, [convexUrl]);

  // Create client safely with fallback
  const convex = useMemo(() => {
    if (!convexUrl) {
      // Prevent crash: return a dummy client
      console.warn("Convex URL missing, initializing fallback client.");
      return new ConvexReactClient("https://example.com", {
        unsavedChangesWarning: false,
      });
    }

    return new ConvexReactClient(convexUrl, {
      unsavedChangesWarning: false,
    });
  }, [convexUrl]);

  return (
    <ConvexProvider client={convex}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </ThemeProvider>
    </ConvexProvider>
  );
}
