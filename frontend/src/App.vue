<template>
  <div class="app-shell">
    <aside class="app-side">
      <h1 class="app-title">文档审校台</h1>
      <nav class="nav-list">
        <RouterLink v-for="item in navItems" :key="item.path" :to="item.path" class="nav-item">
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
    <main class="app-main">
      <header class="app-head">
        <span class="head-desc">技术写作团队审校文档，核对术语与交叉引用后保存可重新打开。</span>
      </header>
      <RouterView :key="$route.path" />
    </main>
  </div>
</template>

<script setup lang="ts">
const navItems = [{ label: "校样交付", path: "/proof-desk" }, { label: "运营概览", path: "/" }, { label: "文档稿件", path: "/manuscript" }, { label: "审阅任务", path: "/reviewtask" }, { label: "审阅意见", path: "/comment" }, { label: "修订追踪", path: "/tracking" }, { label: "体例检查", path: "/stylecheck" }, { label: "术语表", path: "/glossary" }, { label: "交叉引用", path: "/crossref" }, { label: "图表清单", path: "/figuretable" }, { label: "公式校验", path: "/equation" }, { label: "引文核对", path: "/citation" }, { label: "版本快照", path: "/snapshot" }, { label: "合并审阅", path: "/mergereview" }, { label: "审批流程", path: "/approval" }, { label: "发布说明", path: "/releasenote" }, { label: "翻译对照", path: "/translate" }, { label: "无障碍审计", path: "/a11y" }, { label: "元数据索引", path: "/meta" }, { label: "排班交接", path: "/workshift" }]
</script>
