import { Stack, useLocalSearchParams } from 'expo-router';

import { EmptyState } from '@/components/empty-state';
import { Markdown } from '@/components/markdown';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { getDocPage } from '@/data/docs';

export default function DocScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const page = getDocPage(slug);

  if (!page) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState icon="docs" title="Page not found" text={`There is no docs page "${slug}".`} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: page.title }} />
      <ThemedText type="small" themeColor="textSecondary">
        {page.owner} · updated {page.updated}
      </ThemedText>
      <Markdown content={page.content} />
    </Screen>
  );
}
