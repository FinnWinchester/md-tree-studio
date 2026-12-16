<script setup lang="ts">
import { computed } from 'vue'
import PackIcon from '@/components/atoms/PackIcon.vue'
import { useStudio } from '@/composables/useStudio'
import { useTheme } from '@/composables/useTheme'
import { resolveFolderIcon } from '@/icon-packs'

const props = defineProps<{ name: string }>()
const studio = useStudio()
const theme = useTheme()

const src = computed(() => {
  // No rule matches an empty name, so it resolves to the regular folder.
  const name = studio.namedFolderIcons.value ? props.name : ''

  return resolveFolderIcon(name, theme.isDark.value)
})
</script>

<template>
  <PackIcon :src="src" />
</template>
