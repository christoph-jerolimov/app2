import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { templates } from '@/data/self-service';
import { useTheme } from '@/hooks/use-theme';

export default function SelfServiceScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Screen>
      <ThemedText type="small" themeColor="textSecondary">
        Pick a template. Every form is generated from a JSON Schema.
      </ThemedText>
      <View style={styles.grid}>
        {templates.map((template) => (
          <Pressable
            key={template.id}
            accessibilityRole="link"
            onPress={() => router.push({ pathname: '/self-service/[template]', params: { template: template.id } })}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.card}>
              <Icon name={template.icon} size={28} color={theme.accent} />
              <ThemedText type="smallBold">{template.title}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.description}>
                {template.description}
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {template.owner}
              </ThemedText>
            </ThemedView>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  item: {
    flexGrow: 1,
    flexBasis: 240,
  },
  card: {
    flex: 1,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  description: {
    flexGrow: 1,
  },
  pressed: {
    opacity: 0.7,
  },
});
