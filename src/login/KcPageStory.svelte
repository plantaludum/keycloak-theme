<script lang="ts">
  import KcPage from './KcPage.svelte';
  import { getKcContextMock, storyLanguageTag, type KcPageStoryProps } from './KcPageStory';

  const { pageId, kcContext }: KcPageStoryProps = $props();
  const kcContextMock = $derived(
    getKcContextMock({
      pageId,
      overrides: { ...kcContext, locale: { currentLanguageTag: $storyLanguageTag, ...kcContext?.locale } },
    }),
  );
</script>

<!-- KcPage reads the language once, when it is created. The key creates it again on a change. -->
{#key $storyLanguageTag}
  <KcPage kcContext={kcContextMock} />
{/key}
