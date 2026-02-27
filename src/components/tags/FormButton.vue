<script setup>

    defineProps({
        buttonName: {
            type: String,
            required: true
        },
        loading: {
            type: Boolean,
            required: false
        }
    })
</script>

<template>
    <button type="button" class="btn btn-primary">
        <span>{{ buttonName }}</span>
        <span v-if="loading" class="spinner-border spinner-border-sm text-light"></span>
    </button>

</template>

<style scoped>

</style>