import { defineConfig } from "vitest/config";

// Screens import "react-native"; in tests we render them through react-native-web in jsdom.
export default defineConfig({
  resolve: {
    alias: [{ find: /^react-native$/, replacement: "react-native-web" }],
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
