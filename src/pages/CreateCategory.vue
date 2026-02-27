<script setup>
import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useRouter} from "vue-router";
import {reactive} from "vue";
import {useCreateCategory} from "@/stores/category/createCategory.js";

const router = useRouter();
let category = reactive({
    name: ""
});

function createCategory() {
    useCreateCategory().categoryCreate(category)
        .then(() => {
            router.push('/')
        })
}

</script>

<template>
    <div class="row">
        <div class="col-12 col-md-6">
            <FormInput
                v-model="category.name"
                label-name="Kategoriya yaratish"
                props-id="category"
            >
            </FormInput>
            <FormButton
                @click="createCategory"
                button-name="Yaratish"
                class="btn-success"
            >
            </FormButton>
        </div>
    </div>
</template>

<style scoped>

</style>
