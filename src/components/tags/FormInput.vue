<script setup>
defineProps({
    inputType: {
        type: String,
        default: 'text'
    },
    labelName: String,
    propsId: String,
    modelValue: String
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
    <div class="mb-3">
        <label :for="propsId" class="form-label">{{ labelName }}</label>
        <input
            :type="inputType"
            class="form-control"
            :id="propsId"
            :value="modelValue"
            @input="emit('update:modelValue', $event.target.value)"
            required
        >
    </div>
</template>