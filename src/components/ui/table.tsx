import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type Column<Row> = {
  key: string;
  title: string;
  width: number;
  align?: 'left' | 'right';
  render: (row: Row) => ReactNode;
};

type Props<Row> = {
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  onRowPress?: (row: Row) => void;
  emptyText?: string;
};

/** Simple data table. Scrolls horizontally when the columns are wider than the screen. */
export function Table<Row>({ columns, rows, rowKey, onRowPress, emptyText = 'No entries' }: Props<Row>) {
  const theme = useTheme();
  const cell = (column: Column<Row>) => [
    styles.cell,
    { width: column.width, alignItems: column.align === 'right' ? ('flex-end' as const) : ('flex-start' as const) },
  ];

  if (rows.length === 0) {
    return (
      <ThemedText type="small" themeColor="textSecondary">
        {emptyText}
      </ThemedText>
    );
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View>
        <View style={[styles.row, { borderBottomColor: theme.border, borderBottomWidth: 1 }]}>
          {columns.map((column) => (
            <View key={column.key} style={cell(column)}>
              <ThemedText type="small" themeColor="textSecondary">
                {column.title}
              </ThemedText>
            </View>
          ))}
        </View>
        {rows.map((row, index) => {
          const content = columns.map((column) => (
            <View key={column.key} style={cell(column)}>
              {column.render(row)}
            </View>
          ));
          const rowStyle = [
            styles.row,
            index > 0 && { borderTopColor: theme.border, borderTopWidth: StyleSheet.hairlineWidth },
          ];
          return onRowPress ? (
            <Pressable
              key={rowKey(row)}
              onPress={() => onRowPress(row)}
              accessibilityRole="link"
              style={({ pressed }) => [rowStyle, pressed && styles.pressed]}>
              {content}
            </Pressable>
          ) : (
            <View key={rowKey(row)} style={rowStyle}>
              {content}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

/** Plain text cell. */
export function Cell({ children, bold, mono }: { children: ReactNode; bold?: boolean; mono?: boolean }) {
  return (
    <ThemedText type={mono ? 'code' : bold ? 'smallBold' : 'small'} numberOfLines={1}>
      {children}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cell: {
    paddingVertical: Spacing.two + Spacing.one,
    paddingRight: Spacing.three,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
});
