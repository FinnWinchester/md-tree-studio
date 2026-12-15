import { computed, ref } from 'vue'
import { findNode, findNodeByLine } from '@/core/tree'
import { useStudio } from '@/composables/useStudio'

interface HoveredNode {
  id: string
  /** Ids only mean something for the Markdown they were read from, so an edit drops the hover. */
  md: string
}

const hovered = ref<HoveredNode | null>(null)

/** Shared by the Markdown editor and the explorer, so each one can highlight what is hovered in the other. */
export function useNodeHover() {
  const studio = useStudio()

  const hoveredId = computed(() => {
    return hovered.value?.md === studio.active.value.md ? hovered.value.id : null
  })

  const hoveredLine = computed(() => {
    if (hoveredId.value === null) {
      return null
    }

    return findNode(studio.roots.value, hoveredId.value)?.node.line ?? null
  })

  function hoverNode(id: string | null) {
    hovered.value = id === null ? null : { id, md: studio.active.value.md }
  }

  function hoverLine(line: number | null) {
    const node = line === null ? null : findNodeByLine(studio.roots.value, line)

    hoverNode(node?.id ?? null)
  }

  return { hoveredId, hoveredLine, hoverNode, hoverLine }
}

export function resetNodeHover() {
  hovered.value = null
}
