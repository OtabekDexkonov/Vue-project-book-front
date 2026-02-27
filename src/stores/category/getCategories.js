import { defineStore } from 'pinia'
import { reactive } from "vue";
import {client} from '@/plugins/axios.js'

export const useFetchCategories = defineStore('fetchCategories', () => {
    const state = reactive({
        categories: [],
        count: 0
    })

    async function categoriesGet() {
        try {
            const res = await client.get('/categories')
            state.categories = res.data.member
            state.count = res.data.totalItems
            console.log('Kategoriyalar olindi')
        } catch (e) {
            console.log('Kategoriyalar olishda xato', e)
        }
    }

    return { state, categoriesGet }
})
