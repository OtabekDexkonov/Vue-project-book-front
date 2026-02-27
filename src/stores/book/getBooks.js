import {defineStore} from "pinia";
import {reactive} from "vue";
import {client} from "@/plugins/axios.js";


export const useFetchBooks = defineStore(
    'fetchBooks',
    () => {
        const state = reactive({
            books: [],
            count: 0
        })

        function booksGet() {
            return new Promise((resolve, reject) => {
                client.get('books')
                    .then((res) => {
                        console.log("Kitoblar olindi")
                        state.books = res.data['member']
                        state.count = res.data['totalItems']
                        resolve()
                    })
                    .catch(() => {
                        console.log("Kitoblarni olishda xato")
                        reject()
                    })
            })
        }

        return {booksGet, state}
    }
)