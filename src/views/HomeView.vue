<template>
  <section class="hero-section">
    <div class="hero-card">
      <p class="eyebrow">Busan travel hub</p>
      <p class="description">
        관광지, 커뮤니티, 추천 장소를 한 흐름으로 만나보세요.
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  width: min(1180px, calc(100% - 32px));
  margin: 24px auto 0;
}

.hero-card {
  padding: 36px;
  border-radius: 28px;
  background: linear-gradient(135deg, #ffffff 0%, #f4f8ff 100%);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #2563eb;
  font-weight: 700;
}

h1 {
  margin: 0;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
  color: #0f172a;
}

.description {
  margin: 12px 0 0;
  color: #475569;
  font-size: 1rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.hero-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
}

.hero-button.primary {
  background: #2563eb;
  color: #fff;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.18);
}

.hero-button.secondary {
  background: #f8fbff;
  color: #1e3a8a;
  border: 1px solid rgba(37, 99, 235, 0.14);
}

@media (max-width: 768px) {
  .hero-card {
    padding: 24px;
  }
}
</style>
