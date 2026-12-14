<script setup>
const route = useRoute()
const path = route.params.slug.join('/')
const preview = Boolean(route.query._storyblok)
const api = useStoryblokApi()
const version = preview ? 'draft' : 'published'
const { data: story, error } = await useAsyncData('cms:' + version + ':' + path, async () => {
  try {
    const response = await api.get('cdn/stories/' + path, { version })
    return response.data.story
  } catch (e) {
    const missing = Number(e.status ?? e.response?.status) === 404
    throw createError({ statusCode: missing ? 404 : 503, statusMessage: missing ? 'Page not found' : 'CMS unavailable' })
  }
})
if (error.value) throw createError(error.value)
if (!story.value?.content) throw createError({ statusCode: 404, statusMessage: 'Page not found' })

if (preview) {
  useSeoMeta({ robots: 'noindex, nofollow' })
  onMounted(() => useStoryblokBridge(story.value.id, updated => { story.value = updated }))
}
useSeoMeta({ ogUrl: 'https://evola-bikes.com/' + path })
</script>
 
<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>