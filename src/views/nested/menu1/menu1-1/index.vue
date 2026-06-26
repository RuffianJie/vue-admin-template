<template>
  <nested-page title="menu 1-1" type="success">
    <router-view />
  </nested-page>
</template>

<script>
import NestedPage from '@/components/NestedPage'

export default {
  components: { NestedPage }
}
</script>
