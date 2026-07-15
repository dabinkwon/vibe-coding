<template>
  <section id="place" class="place-shell">
    <header class="place-header"></header>

  </section>
</template>

<script setup>
const places = [
  {
    title: '해운대',
    tag: '관광지',
    copy: '바다와 야경이 아름다운 부산의 대표 명소입니다.',
    gradient: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)'
  },
  {
    title: '광안리',
    tag: '야경',
    copy: '산책과 맛집, 포토존이 모두 즐비한 핫플레이스입니다.',
    gradient: 'linear-gradient(135deg, #93c5fd 0%, #3b82f6 100%)'
  },
  {
    title: '부산국제영화제',
    tag: '축제',
    copy: '매년 다양한 이벤트와 문화 콘텐츠를 만날 수 있습니다.',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #60a5fa 100%)'
  }
]
</script>

<style scoped>
.place-shell {
  width: min(1180px, calc(100% - 32px));
  margin: 24px auto 0;
  padding: 28px;
  border-radius: 28px;
  background: #ffffff;
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
}

.place-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 20px;
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #2563eb;
  font-weight: 700;
}

h2 {
  margin: 0;
  color: #0f172a;
}

.description {
  margin: 8px 0 0;
  color: #475569;
}

.place-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.place-card {
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: #fff;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);
}

.place-image {
  height: 140px;
}

.place-content {
  padding: 16px;
}

.place-tag {
  margin: 0 0 6px;
  color: #2563eb;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
}

h3 {
  margin: 0 0 8px;
  color: #0f172a;
}

.place-copy {
  margin: 0;
  color: #475569;
  line-height: 1.6;
  font-size: 0.95rem;
}

@media (max-width: 900px) {
  .place-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .place-shell {
    padding: 20px;
  }

  .place-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
