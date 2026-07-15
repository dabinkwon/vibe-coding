<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: [Number, Object],
    required: true
  },
  totalPages: {
    type: [Number, Object],
    required: true
  }
})

const emit = defineEmits(['change-page'])

// Ensure we always compare numbers even if parent passed a ref or computed
const currentPageNum = computed(() => Number(props.currentPage?.value ?? props.currentPage ?? 1))
const totalPagesNum = computed(() => Math.max(0, Number(props.totalPages?.value ?? props.totalPages ?? 0)))

function changePage(page) {
  if (page < 1 || page > totalPagesNum.value) return
  emit('change-page', page)
}
</script>

<template>
  <nav v-if="totalPagesNum > 1" class="pagination" aria-label="페이지 이동">
    <button type="button" :disabled="currentPageNum === 1" @click="changePage(currentPageNum - 1)">
      이전
    </button>
    <button
      v-for="page in totalPagesNum"
      :key="page"
      type="button"
      :class="{ active: page === currentPageNum }"
      @click="changePage(page)"
    >
      {{ page }}
    </button>
    <button type="button" :disabled="currentPageNum === totalPagesNum" @click="changePage(currentPageNum + 1)">
      다음
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

button {
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  padding: 0.45rem 0.75rem;
  background: #fff;
  color: #334155;
  cursor: pointer;
}

button.active {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
