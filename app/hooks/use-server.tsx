import type { ServerResponse, User } from "~/types"
import config from "../../config"
import { useAuthStore } from "~/stores/auth"

async function refreshAccessToken(): Promise<{ access_token: string, user: User } | null> {
    const res = await fetch(`${config.serverHost}/auth/token`, {
        method: "POST",
        credentials: "include",
    })

    if (!res.ok) return null

    const json = await res.json()

    return json.data
}

export function useServer() {

    const getToken = () => useAuthStore.getState().accessToken
    const setToken = useAuthStore.getState().setUser
    const clearAuth = useAuthStore.getState().clear

    async function request<T, E>(
        method: string,
        route: string,
        body?: any,
        retry = true
    ): Promise<ServerResponse<T, E>> {
        try {
            const res = await fetch(`${config.serverHost}/${route}`, {
                method: method,
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    ...(getToken()
                        ? { Authorization: `Bearer ${getToken()}` }
                        : {})
                },
                ...(method !== 'GET' ? { body: body ? JSON.stringify(body) : "" } : {})
            })

            if (res.status > 399 && retry) {
                const newToken = await refreshAccessToken()

                if (newToken) {
                    setToken(newToken.access_token, newToken.user)
                    return await request<T, E>(method, route, body, false)
                }

                clearAuth()
            }

            return await res.json()

        } catch (error) {

            console.error(error)

        }

    }

    return {

        async get<T = any, E = any>(route: string, retry: boolean = false) {
            return await request<T, E>("GET", route, undefined, retry)
        },

        async post<T = any, E = any>(route: string, body?: any) {
            return await request<T, E>("POST", route, body)
        },

        async put<T = any, E = any>(route: string, body?: any) {
            return await request<T, E>("PUT", route, body)
        },

        async patch<T = any, E = any>(route: string, body?: any) {
            return await request<T, E>("PATCH", route, body)
        },

        async delete<T = any, E = any>(route: string) {
            return await request<T, E>("DELETE", route)
        },

        async login(email: string, password: string) {
            return await request<{ user: User, access_token: string }, any>("post", "auth/login", { email, password })


        }
    }
}
