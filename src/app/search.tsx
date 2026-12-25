import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { EmptyState } from '@/components/empty-state';
import { Icon, type IconName } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Chip, FilterGroup } from '@/components/ui/chips';
import { SearchInput } from '@/components/ui/search-input';
import { Spacing } from '@/constants/theme';
import { resultTypes, search, type ResultType, type SearchResult } from '@/data/search';
import { useTheme } from '@/hooks/use-theme';

const typeIcon: Record<ResultType, IconName> = {
  Catalog: 'catalog',
  Docs: 'docs',
  API: 'api',
  Templates: 'selfService',
  Orders: 'orders',
  Customers: 'customers',
};

const examples = ['orders', 'payments', 'deploy', 'postgres', 'refund', 'priya'];

export default function SearchScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<ResultType | null>(null);

  const all = search(query);
  const counts: Partial<Record<ResultType, number>> = {};
  for (const result of all) counts[result.type] = (counts[result.type] ?? 0) + 1;
  // Only offer types that have results, and group the list by type.
  const availableTypes = resultTypes.filter((t) => counts[t]);
  const activeType = type && counts[type] ? type : null;
  const groups = availableTypes
    .filter((t) => !activeType || t === activeType)
    .map((t) => ({ type: t, results: all.filter((result) => result.type === t) }));

  const row = (result: SearchResult, index: number) => (
    <Pressable
      key={result.id}
      accessibilityRole="link"
      onPress={() => router.push(result.href)}
      style={({ pressed }) => pressed && styles.pressed}>
      <ListRow
        first={index === 0}
        leading={<Icon name={typeIcon[result.type]} color={theme.textSecondary} />}
        title={result.title}
        subtitle={result.subtitle}
        trailing={<Icon name="chevron" size={18} color={theme.textSecondary} />}
      />
    </Pressable>
  );

  return (
    <Screen>
      <SearchInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search catalog, docs, APIs, orders…"
        autoFocus
      />

      {query.trim() === '' ? (
        <Card title="Try a search" subtitle="Results come from the demo data of every page">
          <View style={styles.examples}>
            {examples.map((example) => (
              <Chip key={example} label={example} onPress={() => setQuery(example)} />
            ))}
          </View>
        </Card>
      ) : all.length === 0 ? (
        <EmptyState icon="search" title={`No results for "${query.trim()}"`} text="Check the spelling or try a shorter term." />
      ) : (
        <>
          <FilterGroup
            label={`${all.length} ${all.length === 1 ? 'result' : 'results'}`}
            options={availableTypes}
            value={activeType}
            onChange={setType}
            counts={counts}
          />
          {groups.map((group) => (
            <Card key={group.type} title={group.type} subtitle={`${group.results.length} found`}>
              <View>{group.results.slice(0, activeType ? undefined : 4).map(row)}</View>
              {!activeType && group.results.length > 4 && (
                <Pressable onPress={() => setType(group.type)} accessibilityRole="button">
                  <ThemedText type="linkPrimary">Show all {group.results.length}</ThemedText>
                </Pressable>
              )}
            </Card>
          ))}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  examples: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.6,
  },
});
