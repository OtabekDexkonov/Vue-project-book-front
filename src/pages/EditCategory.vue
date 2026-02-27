<script setup>

import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {computed, ref} from "vue";
import {useFetchCategories} from "@/stores/category/getCategories.js";
import {useChangeCategory} from "@/stores/category/changeCategory.js";
import {useDeleteCategory} from "@/stores/category/deleteCategory.js";

const fetchStore = useFetchCategories()
const categories = computed(() => fetchStore.state.categories)

let isChange = ref(false)
let id = ref()
let name = ref('')

function select(category) {
    isChange.value = true
    id.value = category.id
    name.value = category.name
}

function change() {

    if (!id.value) {
        alert("Kategoriya ID topilmadi")

        return;
    }

    useChangeCategory().categoryChange(id.value, {name: name.value})
        .then(() => {
            fetchStore.categoriesGet()
            isChange.value = false
        })
        .catch(() => {
            alert("Kategoriyalar o'zgarishda xato yuz berdi !")
        })
}

function remove(id) {
    useDeleteCategory().categoryDelete(id)
        .then(() => {
            fetchStore.categoriesGet()
        })
}

</script>

<template>
    <div>
        <div v-if="isChange" class="row">
            <div class="col-12 col-md-6">
                <FormInput v-model="name" label-name="Kategoriya nomi" props-id="category"/>
                <FormButton @click="change" button-name="O'zgartirish" class="btn-primary"/>
            </div>
        </div>

        <table v-else class="table">
            <thead>
            <tr>
                <th scope="col">Kategoriya id'isi</th>
                <th scope="col">Kategoriya nomi</th>
                <th scope="col">O'zgartirish</th>
                <th scope="col">O'chirish</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="category in categories" :key="category.id">
                <th scope="row">{{category.id}}</th>
                <td>{{category.name}}</td>
                <td><button @click="select(category)" class="btn btn-success">O'zgartirish</button></td>
                <td><button @click="remove(category.id)" class="btn btn-danger">O'chirish</button></td>
            </tr>
            </tbody>

        </table>

    </div>
</template>

<style scoped>

</style>