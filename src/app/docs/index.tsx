import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { docPages } from '@/data/docs';
import { useTheme } from '@/hooks/use-theme';

export default function DocsScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Screen>
      <Card title="Tech docs" subtitle="Markdown pages, rendered in the app">
        <View>
          {docPages.map((page, index) => (
            <Pressable
              key={page.slug}
              accessibilityRole="link"
              onPress={() => router.push({ pathname: '/docs/[slug]', params: { slug: page.slug } })}
              style={({ pressed }) => pressed && styles.pressed}>
              <ListRow
                first={index === 0}
                leading={<Icon name="docs" color={theme.textSecondary} />}
                title={page.title}
                subtitle={`${page.owner} · updated ${page.updated}`}
                trailing={<Icon name="chevron" size={18} color={theme.textSecondary} />}
              />
            </Pressable>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.6,
  },
});
