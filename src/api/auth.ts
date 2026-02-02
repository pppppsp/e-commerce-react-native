import { api } from "./client";
import { useAuthStore } from "../store/authStore";

export async function login(email:string, password:string){
    const deviceId = await useAuthStore.getState().ensureDeviceId();
    const response = await api.post("/auth/login", {email, password, device_id:deviceId});
    await useAuthStore.getState().setTokens(response.data.access_token, response.data.refresh_token)

}

export async function logout() { 
    const refresh = useAuthStore.getState().refreshToken;
    try { 
        if (refresh) await api.post("/auth/post", { refresh_token:refresh});
    } finally {
        await useAuthStore.getState().clear();
    }
}