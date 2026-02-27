<script setup>
import {useFetchBooks} from "@/stores/book/getBooks.js";
import {computed} from "vue";

useFetchBooks().booksGet()
const books = computed(() => useFetchBooks().state.books)

</script>

<template>
    <div class="row">

        <!-- kitob boshlandi -->
        <div
            v-for="book in books"
            :key="book['@id'] ?? book.id"
            class="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4 d-flex">
            <div class="card w-100 h-100 d-flex flex-column">
                <img
                    v-if="book.image && book.image.contentUrl"
                    :src="'http://localhost:8505' + book.image.contentUrl"
                    class="card-img-top"
                    alt="..."
                    style="max-height: 250px;"
                >
                <div class="card-body">
                    <div class="text-end">{{book.category.name}}</div>
                    <h5 class="card-title">{{book.name}}</h5>
                    <p class="card-text">{{book.description}}</p>
                    <router-link to="/book-info" class="btn btn-primary">O'qish</router-link>
                </div>
            </div>
        </div>
        <!-- kitob tugadi -->

    </div>
</template>

<style scoped>

</style>