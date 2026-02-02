import { Stack } from "expo-router";
import React, { useEffect } from "react";
import {QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();


export default function RootLayout() {
  const bootstrap = [];


  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
      </Stack>
    </QueryClientProvider>
  );
}
