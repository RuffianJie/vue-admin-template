<template>
  <nested-page title="menu 1">
    <router-view />
  </nested-page>
</template>

<script>
import NestedPage from '@/components/NestedPage'

export default {
  components: { NestedPage }
}
</script>
