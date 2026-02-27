import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";


export const useCreateCategory = defineStore(
    'createCategory',
    () => {
        function categoryCreate(data) {
            return new Promise((resolve, reject) => {
                client.post('categories', data)
                    .then((res) => {
                        console.log("Kategoriyalar yaratildi !")
                        resolve()
                    })
                    .catch(() => {
                        console.log("Kategoriyalar yaratishda xato !")
                        reject()
                    })
            })
        }

        return {categoryCreate}
    }
)
