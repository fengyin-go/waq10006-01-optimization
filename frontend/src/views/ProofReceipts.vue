<template>
  <section class="page">
    <header class="page-head"><h2>印务收件</h2><RouterLink to="/proof-desk">返回校样交付</RouterLink></header>
    <label class="create-field">印务经办人 <input v-model="operator"></label>
    <p role="status">{{ notice }}</p>
    <p v-if="!deliveries.length">暂无待印单。</p>
    <article v-for="delivery in deliveries" :key="delivery.number">
      <h3>{{ delivery.number }} 号单 · {{ delivery.issue }}</h3>
      <p>{{ delivery.recipient }} · {{ delivery.state }} <span v-if="delivery.collectedBy">· {{ delivery.collectedBy }}</span></p>
      <ul><li v-for="piece in delivery.pieces" :key="`${piece.section}/${piece.rowId}`">{{ piece.title }}</li></ul>
      <button class="btn" type="button" @click="downloadProof(delivery)">下载原校样</button>
      <template v-if="delivery.state === '待印'">
        <button class="btn primary" type="button" @click="finish(delivery.number, '已收件')">确认收件</button>
        <button class="btn" type="button" @click="finish(delivery.number, '已撤单')">撤销待印</button>
      </template>
    </article>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { downloadProof, finishDelivery, readDeliveries } from '@/domain/proof-delivery'

const deliveries = ref(readDeliveries())
const operator = ref('')
const notice = ref('')

function finish(number: number, state: '已收件' | '已撤单') {
  notice.value = finishDelivery(number, operator.value, state)
    ? `${number} 号单${state}`
    : '填写经办人后重试，或刷新核对单据状态。'
  deliveries.value = readDeliveries()
}
</script>
