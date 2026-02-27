import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";


export const useDeleteCategory = defineStore(
    'deleteCategory',
    () => {
        function categoryDelete(id) {
            return new Promise((resolve, reject) => {
                client.delete('categories/' + id)
                    .then((res) => {
                        console.log("Kategoriyalar o'chirildi !")
                        resolve()
                    })
                    .catch((error) => {
                        console.log("Kategoriyalar o'chirishda xato !")
                        reject()
                    })
            })
        }

        return {categoryDelete}
    }
)
