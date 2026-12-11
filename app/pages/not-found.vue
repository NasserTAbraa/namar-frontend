<script setup lang="ts">
/*
 * Prerendered 404 page. Static servers serve this file (with a 404 status) for unknown URLs,
 * so visitors get a localised page even before JavaScript runs. See deploy/server.cjs and public/.htaccess.
 */
</script>

<template>
  <UiErrorContent :status-code="404" />
</template>
