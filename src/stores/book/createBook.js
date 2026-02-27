import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";


export const useCreateBook = defineStore(
    'createBook',
    () => {
        function bookCreate(data) {
            return new Promise((resolve, reject) => {
                client.post('books', data)
                    .then(() => {
                        console.log("Kitob yaratildi !")
                        resolve()
                    })
                    .catch(() => {
                        console.log("Kitob yaratishda xato !")
                        reject()
                    })
            })
        }

        return {bookCreate}
    }
)
