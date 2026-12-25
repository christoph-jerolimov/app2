import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function EmptyState({ icon, title, text }: { icon: IconName; title: string; text?: string }) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Icon name={icon} size={32} color={theme.textSecondary} />
      <ThemedText type="smallBold">{title}</ThemedText>
      {text && (
        <ThemedText type="small" themeColor="textSecondary" style={styles.text}>
          {text}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.five,
  },
  text: {
    textAlign: 'center',
  },
});
