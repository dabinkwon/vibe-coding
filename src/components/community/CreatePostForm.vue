<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['submit'])

const form = reactive({
  title: '',
  content: '',
  password: '',
  category: '맛집'
})

const error = reactive({ message: '' })

function sanitizePassword(value) {
  return value.replace(/\D/g, '').slice(0, 4)
}

function handleKeyDown(e) {
  // allow control keys: backspace, tab, arrows, delete
  const allowed = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete']
  if (allowed.includes(e.key)) return
  // allow digits only
  if (!/^[0-9]$/.test(e.key)) {
    e.preventDefault()
  }
}

function handlePaste(e) {
  const pasted = (e.clipboardData || window.clipboardData).getData('text') || ''
  const digits = sanitizePassword(pasted)
  if (digits !== pasted) {
    e.preventDefault()
    // insert cleaned digits at cursor
    const el = e.target
    const start = el.selectionStart
    const end = el.selectionEnd
    const newVal = (el.value.slice(0, start) + digits + el.value.slice(end)).slice(0, 4)
    form.password = newVal
  }
}

function submit() {
  error.message = ''
  if (!form.title.trim() || !form.content.trim()) {
    error.message = '제목과 내용을 입력해주세요.'
    return
  }

  const pass = String(form.password || '')
  if (!/^\d{4}$/.test(pass)) {
    error.message = '비밀번호는 숫자 4자리여야 합니다.'
    return
  }

  emit('submit', {
    title: form.title.trim(),
    content: form.content.trim(),
    password: pass,
    category: form.category
  })

  form.title = ''
  form.content = ''
  form.password = ''
  form.category = '맛집'
}
</script>

<template>
  <form class="post-form" @submit.prevent="submit">
    <input v-model="form.title" placeholder="제목" class="field" />
    <select v-model="form.category" class="field">
      <option value="맛집">맛집</option>
      <option value="카페">카페</option>
      <option value="여행지">여행지</option>
      <option value="행사/축제">행사/축제</option>
      <option value="기타">기타</option>
    </select>
    <input
      :value="form.password"
      type="password"
      inputmode="numeric"
      pattern="\\d{4}"
      maxlength="4"
      placeholder="비밀번호 (숫자 4자리)"
      class="field"
      @input="form.password = sanitizePassword($event.target.value)"
      @keydown="handleKeyDown"
      @paste="handlePaste"
    />
    <textarea v-model="form.content" rows="5" placeholder="내용" class="field" />
    <div class="actions">
      <button type="submit" class="submit-button">등록</button>
    </div>
    <p v-if="error.message" class="error-text">{{ error.message }}</p>
  </form>
</template>

<style scoped>
.post-form {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.field {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 0.7rem 0.8rem;
  font: inherit;
  background: #fff;
}

textarea {
  resize: vertical;
}

.actions {
  display: flex;
  justify-content: flex-end;
}

.submit-button {
  border: none;
  border-radius: 10px;
  padding: 0.7rem 1rem;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
