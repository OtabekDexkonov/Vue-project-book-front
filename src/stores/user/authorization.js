import {defineStore} from "pinia";
import {ref} from "vue";
import axios from "axios";
import {useRouter} from "vue-router";

export const useAuthorization = defineStore('authorization', () => {
    // State
    const token = ref(localStorage.getItem('token') || null)
    const loading = ref(false)
    const error = ref(null)
    const isAuthenticated = ref(!!token.value)

    const router = useRouter()

    // Login funksiyasi
    function userAuth(data) {
        loading.value = true
        error.value = null

        return new Promise((resolve, reject) => {
            axios.post('http://localhost:8505/api/users/auth', data)
                .then((res) => {
                    console.log('Token olindi:', res.data.token)

                    // Token ni saqlash
                    token.value = res.data.token
                    localStorage.setItem('token', res.data.token)
                    isAuthenticated.value = true

                    loading.value = false
                    resolve(res.data)
                })
                .catch((err) => {
                    console.error('Auth xatolik:', err)

                    error.value = err.response?.data?.message || 'Xatolik yuz berdi'
                    loading.value = false
                    isAuthenticated.value = false

                    reject(err)
                })
        })
    }

    // Logout funksiyasi
    function logout() {
        token.value = null
        isAuthenticated.value = false
        localStorage.removeItem('token')
        router.push('/login')
    }

    // Token tekshirish
    function checkAuth() {
        const savedToken = localStorage.getItem('token')
        if (savedToken) {
            token.value = savedToken
            isAuthenticated.value = true
            return true
        }
        return false
    }

    return {
        // State
        token,
        loading,
        error,
        isAuthenticated,

        // Actions
        userAuth,
        logout,
        checkAuth
    }
})
