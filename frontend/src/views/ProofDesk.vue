<template>
  <section class="page">
    <header class="page-head"><h2>校样交付</h2><RouterLink to="/proof-receipts">去印务收件</RouterLink></header>
    <p>从已核准的材料中选取同刊校样，填写刊次和收件方。发件完成后可下载现有校样。</p>
    <form @submit.prevent="submit">
      <label class="create-field">送印刊次 <input v-model="issue" required></label>
      <label class="create-field">收件方 <input v-model="recipient" required></label>
      <fieldset v-for="section in sections" :key="section.key">
        <legend>{{ section.label }}</legend>
        <RouterLink :to="`/${section.key}`">核对来源</RouterLink>
        <ul v-if="section.pieces.length">
          <li v-for="piece in section.pieces" :key="piece.rowId">
            <label><input v-model="selected" type="checkbox" :value="piece"> {{ piece.title }}（{{ piece.edition }}）</label>
          </li>
        </ul>
        <p v-else>暂无已核准材料。</p>
      </fieldset>
      <button class="btn primary" type="submit">生成待印单</button>
    </form>
    <p role="status">{{ notice }}</p>
    <section v-if="current">
      <h3>待印单 {{ current.number }}</h3>
      <article aria-label="校样正文">
        <h4>{{ current.issue }}</h4>
        <p v-for="piece in current.pieces" :key="`${piece.section}/${piece.rowId}`">{{ piece.title }}（{{ piece.edition }}）</p>
      </article>
      <button class="btn" type="button" @click="downloadProof(current)">下载校样</button>
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { approvedPieces, createDelivery, downloadProof, proofSections } from '@/domain/proof-delivery'
import type { Delivery, ProofPiece } from '@/domain/proof-delivery'

const sections = proofSections.map(section => ({ ...section, pieces: approvedPieces(section) }))
const issue = ref('')
const recipient = ref('')
const selected = ref<ProofPiece[]>([])
const current = ref<Delivery | null>(null)
const notice = ref('')

function submit() {
  const delivery = createDelivery(issue.value, recipient.value, selected.value)
  if (!delivery) {
    notice.value = '填写送印刊次和收件方，并至少选择一份材料。'
    return
  }
  current.value = delivery
  notice.value = `已生成 ${delivery.number} 号待印单，包含 ${delivery.pieces.length} 份材料。`
}
</script>
