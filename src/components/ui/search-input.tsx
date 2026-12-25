import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedView } from '@/components/themed-view';
import { noFocusRing, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = Pick<TextInputProps, 'placeholder' | 'autoFocus' | 'onSubmitEditing'> & {
  value: string;
  onChangeText: (text: string) => void;
};

export function SearchInput({ value, onChangeText, placeholder = 'Search', ...rest }: Props) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <ThemedView
      type="backgroundElement"
      style={[styles.container, { borderColor: focused ? theme.accent : 'transparent' }]}>
      <Icon name="search" size={20} color={theme.textSecondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        accessibilityLabel={placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, noFocusRing, { color: theme.text }]}
        {...rest}
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChangeText('')} accessibilityLabel="Clear search" hitSlop={8}>
          <Icon name="close" size={18} color={theme.textSecondary} />
        </Pressable>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    minHeight: 48,
    borderWidth: 2,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.two,
  },
});
