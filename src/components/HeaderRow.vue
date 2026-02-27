<script setup>
import {useRouter} from "vue-router";

const router = useRouter()

function logOut() {
    localStorage.removeItem('token')
    router.push('/login')
}
</script>

<template>
    <div class="row">
        <div class="col">
            <header>
                <nav class="navbar navbar-expand-md navbar-dark bg-dark">
                    <div class="container-fluid">
                        <router-link class="navbar-brand" to="/">
                            Kitoblar
                        </router-link>
                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                                data-bs-target="#navbarSupportedContent">
                            <span class="navbar-toggler-icon"></span>
                        </button>
                        <div class="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                <li class="nav-item dropdown">
                                    <a href="#" class="nav-link dropdown-toggle"
                                       role="button" data-bs-toggle="dropdown">
                                        Kategoriya
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li>
                                            <router-link class="dropdown-item" to="/category-edit">
                                                O'zgartirish & O'chirish
                                            </router-link>
                                        </li>
                                        <li>
                                            <router-link class="dropdown-item" to="/category-create">
                                                Yaratish
                                            </router-link>
                                        </li>
                                    </ul>
                                </li>
                                <li class="nav-item">
                                    <router-link to="/book-create" class="nav-link">Kitob yaratish</router-link>
                                </li>
                                <li class="nav-item">
                                    <a href="#" @click.prevent="logOut()" class="nav-link"
                                       style="cursor: pointer;">
                                        Chiqish
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    </div>
</template>

<style scoped>
/* Chiqish tugmasi uchun hover effekt */
.nav-link:hover {
    opacity: 0.8;
}
</style>