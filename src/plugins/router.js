import { createRouter, createWebHistory} from "vue-router";
import {defineAsyncComponent} from "vue";

const ifAuthorized = (to, from, next) => {
    const token = localStorage.getItem('token')
    console.log('Checking auth - Token:', token) // Debug uchun

    if(token !== null && token !== '') {
        next()
    } else {
        console.log('Token yo\'q, /login ga yo\'naltirish')
        next('/login')
    }
}

const ifNotAuthorized = (to, from, next) => {
    if(localStorage.getItem('token') === null) {
        next()
    } else {
        next('/')
    }
}


const routes = [
    {
        path: '/',
        component: () => import('@/pages/HomePage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/book-info',
        component: () => import ('@/pages//BookInfoPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter:ifAuthorized
    },
    {
        path: '/login',
        component: () => import('@/pages/LoginPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/BlankLayout.vue'))
        },
        beforeEnter: ifNotAuthorized
    },
    {
        path: '/category-edit',
        component: () => import('@/pages/EditCategory.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/category-create',
        component: () => import("@/pages/CreateCategory.vue"),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/book-create',
        component: () => import("@/pages/CreateBook.vue"),
        meta: {
            layout: defineAsyncComponent(() => import("@/layouts/DefaultLayout.vue"))
        },
        beforeEnter: ifAuthorized
    }
]

export default createRouter({
    history: createWebHistory(),
    routes,
})
