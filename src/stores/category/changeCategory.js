import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";


export const useChangeCategory = defineStore(
    'changeCategory',
    () => {
        function categoryChange(id, data) {
            return new Promise((resolve, reject) => {
                client.patch(
                    'categories/' + id,
                    data,
                    {
                        headers: {
                            'Content-Type': 'application/merge-patch+json'
                        }
                    }
                )

                    .then((res) => {
                        console.log("Kategoriyalar o'zgartitildi !")
                        resolve()
                    })
                    .catch(() => {
                        console.log("Kategoriyalar o'zgarishda xato !")
                        reject()
                    })
            })
        }

        return {categoryChange}
    }
)
