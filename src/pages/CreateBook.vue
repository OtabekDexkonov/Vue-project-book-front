<script setup>

import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useRouter} from "vue-router";
import {reactive, ref} from "vue";
import {useAddFile} from "@/stores/mediaObject/addFile.js";
import {useCreateBook} from "@/stores/book/createBook.js";
import {useFetchCategories} from "@/stores/category/getCategories.js";

const router = useRouter();
let file = ref();
let book = reactive({
    name: '',
    description: '',
    text: '',
    category: '',
    image: ''
});

function selectImage(event) {
    file = event.target.files[0]
}

function create() {
    useAddFile().addFile(file)
        .then((res) => {
            book.image = res.data['@id']

            useCreateBook().bookCreate(book)
                .then(() => {
                    router.push('/')
                })
        })
}
</script>

<template>
    <div class="row">
        <div class="col-12 col-md-6">
            <h3>Kitob yaratish</h3>
            <FormInput v-model="book.name" props-id="name" label-name="Kitob nomi"/>
            <FormInput v-model="book.description" props-id="description" label-name="Tavsif"/>
            <textarea v-model="book.text" class="form-control" rows="3" placeholder="Matn"/>

            <select v-model="book.category" class="form-select mb-3">
                <option value="" selected disabled> Kategoriya tanlang </option>
                <option
                    v-for="category in useFetchCategories().state.categories"
                    :key="category.id"
                    :value="category['@id']"
                >
                    {{category.name}}
                </option>
            </select>

            <input @change="selectImage($event)" class="form-control mb-3" type="file">
            <FormButton @click="create()" button-name="Yaratish" class="btn-success mb-3"/>
        </div>
    </div>
</template>

<style scoped>

</style>
