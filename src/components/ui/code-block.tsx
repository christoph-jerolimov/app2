import { ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

/** Monospace block; long lines scroll horizontally instead of wrapping. */
export function CodeBlock({ code }: { code: string }) {
  return (
    <ThemedView type="backgroundSelected" style={styles.block}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <ThemedText type="code" style={styles.code} selectable>
          {code}
        </ThemedText>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: Spacing.two,
    padding: Spacing.three,
  },
  code: {
    lineHeight: 18,
  },
});
