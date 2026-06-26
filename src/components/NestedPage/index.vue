<template>
  <div style="padding:30px;">
    <el-alert :closable="false" :title="title" :type="type">
      <slot />
    </el-alert>
  </div>
</template>

<script>
export default {
  name: 'NestedPage',
  props: {
    title: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: 'info'
    }
  }
}
</script>
