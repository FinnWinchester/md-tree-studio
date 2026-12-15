<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { scrollTopToReveal } from '@/core/scroll'

// Pixel metrics shared by the styles and the pointer maths, so a line is always where we think it is.
const LINE_HEIGHT = 20.625
const PADDING = 14

const props = defineProps<{ highlightedLine?: number | null }>()
const emit = defineEmits<{ hoverLine: [line: number | null] }>()
const model = defineModel<string>({ default: '' })

const el = ref<HTMLTextAreaElement>()
let pointerY: number | null = null

const metrics = computed(() => {
  return {
    '--line-height': `${LINE_HEIGHT}px`,
    '--padding': `${PADDING}px`,
    '--highlight-top': `${PADDING + (props.highlightedLine ?? 0) * LINE_HEIGHT}px`,
  }
})

// Reveal a line highlighted from elsewhere, but never scroll under the user's own pointer.
watch(
  () => props.highlightedLine,
  (line) => {
    if (!el.value || pointerY !== null || typeof line !== 'number') {
      return
    }

    const top = PADDING + line * LINE_HEIGHT

    el.value.scrollTop = scrollTopToReveal(el.value, top, top + LINE_HEIGHT)
  },
)

const emitHoveredLine = () => {
  if (!el.value || pointerY === null) {
    return
  }

  const y = pointerY - el.value.getBoundingClientRect().top + el.value.scrollTop - PADDING

  emit('hoverLine', y < 0 ? null : Math.floor(y / LINE_HEIGHT))
}

const handleOnMousemove = (event: MouseEvent) => {
  pointerY = event.clientY
  emitHoveredLine()
}

const handleOnMouseleave = () => {
  pointerY = null
  emit('hoverLine', null)
}
</script>

<template>
  <textarea
    ref="el"
    v-model="model"
    class="textarea"
    :class="{ highlighted: typeof highlightedLine === 'number' }"
    :style="metrics"
    spellcheck="false"
    @mousemove="handleOnMousemove"
    @mouseleave="handleOnMouseleave"
    @scroll="emitHoveredLine"
  />
</template>

<style scoped>
.textarea {
  flex: 1;
  min-height: 260px;
  width: 100%;
  resize: none;
  border: 0;
  padding: var(--padding);
  background: var(--surface);
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: var(--line-height);
  tab-size: 2;
  white-space: pre;
  overflow: auto;
}
/* A textarea can't style one line, so paint a band behind it. "local" makes it scroll with the text. */
.highlighted {
  background-image: linear-gradient(var(--accent-soft), var(--accent-soft));
  background-repeat: no-repeat;
  background-attachment: local;
  background-position: 0 var(--highlight-top);
  background-size: 100% var(--line-height);
}
@media (min-width: 900px) {
  .textarea {
    min-height: 0;
  }
}
.textarea:focus-visible {
  outline-offset: -2px;
}
</style>
