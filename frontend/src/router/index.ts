import { createRouter, createWebHistory } from 'vue-router'

import Overview from '@/views/Overview.vue'
import WorkbenchView from '@/views/WorkbenchView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'overview', component: Overview },
    { path: '/proof-desk', name: 'proof-desk', component: () => import('@/views/ProofDesk.vue') },
    { path: '/proof-receipts', name: 'proof-receipts', component: () => import('@/views/ProofReceipts.vue') },
    { path: '/:moduleKey', name: 'module', component: WorkbenchView, props: true },
  ],
})

export default router
