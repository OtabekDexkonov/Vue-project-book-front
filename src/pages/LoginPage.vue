<script setup>
import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useAuthorization} from "@/stores/user/authorization.js";
import {useRouter} from "vue-router";
import {reactive, ref} from "vue";

const router = useRouter()
let isLoading = ref(false)
let authorization = reactive({
    email: "",
    password: ""
})

function auth() {
    isLoading.value = true
    useAuthorization().userAuth(authorization)
        .then(() => {
            router.push('/')
        })
        .catch(() => {
            console.log('auth funksiyasida xatolik')
        })
}
</script>

<template>
    <div class="row justify-content-center align-items-center vh-100">
        <div class="col-12 col-sm-8 col-md-6">
            <h1 class="text-center mb-4">Kirish</h1>

            <form>
                <!-- Email input - v-model bilan bog'landi -->
                <FormInput
                    input-type="email"
                    label-name="Email"
                    props-id="email"
                    v-model="authorization.email"
                />

                <FormInput
                    input-type="password"
                    label-name="Parol"
                    props-id="password"
                    v-model="authorization.password"
                />

                <div class="text-end">
                    <FormButton
                        button-name="Kirish"
                        @click="auth"
                        :loading="isLoading"
                        class="btn-primary"
                    />
                </div>
            </form>
        </div>
    </div>
</template>

<style scoped>
</style>
