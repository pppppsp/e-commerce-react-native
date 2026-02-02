import { create } from "zustand";
import * as SecureStore from "expo-secure-store";

const REFRESH_KEY = "refresh_token";
const DEVICE_KEY = "device_id";

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  deviceId: string | null;
  isBootstrapped: boolean;

  setTokens: (access: string, refresh: string) => Promise<void>;
  clear: () => Promise<void>;
  bootstrap: () => Promise<void>;
  ensureDeviceId: () => Promise<string>;
};

function randomId() {
  return "dev_" + Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  refreshToken: null,
  deviceId: null,
  isBootstrapped: false,

  setTokens: async (access, refresh) => {
    await SecureStore.setItemAsync(REFRESH_KEY, refresh);
    set({ accessToken: access, refreshToken: refresh });
  },

  clear: async () => {
    await SecureStore.deleteItemAsync(REFRESH_KEY);
    set({ accessToken: null, refreshToken: null });
  },

  ensureDeviceId: async () => {
    const existing = get().deviceId ?? (await SecureStore.getItemAsync(DEVICE_KEY));
    if (existing) {
      set({ deviceId: existing });
      return existing;
    }
    const id = randomId();
    await SecureStore.setItemAsync(DEVICE_KEY, id);
    set({ deviceId: id });
    return id;
  },

  bootstrap: async () => {
    const refresh = await SecureStore.getItemAsync(REFRESH_KEY);
    const deviceId = await SecureStore.getItemAsync(DEVICE_KEY);
    set({
      refreshToken: refresh ?? null,
      deviceId: deviceId ?? null,
      isBootstrapped: true,
    });
  },
}));
