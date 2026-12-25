import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { EmptyState } from '@/components/empty-state';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { FilterGroup } from '@/components/ui/chips';
import { SearchInput } from '@/components/ui/search-input';
import { Spacing } from '@/constants/theme';
import {
  allTags,
  entities,
  kindIcon,
  kinds,
  lifecycles,
  lifecycleTone,
  owners,
  types,
  type Kind,
  type Lifecycle,
} from '@/data/catalog';
import { useTheme } from '@/hooks/use-theme';

export default function CatalogScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [text, setText] = useState('');
  const [kind, setKind] = useState<Kind | null>('Component');
  const [type, setType] = useState<string | null>(null);
  const [lifecycle, setLifecycle] = useState<Lifecycle | null>(null);
  const [owner, setOwner] = useState<string | null>(null);
  const [tag, setTag] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(true);

  const query = text.trim().toLowerCase();
  const results = entities.filter(
    (entity) =>
      (!kind || entity.kind === kind) &&
      (!type || entity.type === type) &&
      (!lifecycle || entity.lifecycle === lifecycle) &&
      (!owner || entity.owner === owner) &&
      (!tag || entity.tags.includes(tag)) &&
      (!query || `${entity.name} ${entity.title} ${entity.description}`.toLowerCase().includes(query)),
  );
  const active = [kind, type, lifecycle, owner, tag].filter(Boolean).length;

  // Only offer the types that exist for the selected kind.
  const typeOptions = kind ? types.filter((t) => entities.some((e) => e.kind === kind && e.type === t)) : types;

  const clear = () => {
    setText('');
    setKind(null);
    setType(null);
    setLifecycle(null);
    setOwner(null);
    setTag(null);
  };

  return (
    <Screen>
      <SearchInput value={text} onChangeText={setText} placeholder="Filter by name or description" />

      <Card>
        <Pressable
          onPress={() => setShowFilters((value) => !value)}
          accessibilityRole="button"
          accessibilityState={{ expanded: showFilters }}
          style={styles.filterHeader}>
          <Icon name="filter" size={20} color={theme.text} />
          <ThemedText type="smallBold" style={styles.filterTitle}>
            Filters{active > 0 ? ` (${active} active)` : ''}
          </ThemedText>
          <Icon name={showFilters ? 'collapse' : 'expand'} size={20} color={theme.textSecondary} />
        </Pressable>
        {showFilters && (
          <View style={styles.filters}>
            <FilterGroup
              label="Kind"
              options={kinds}
              value={kind}
              onChange={(value) => {
                setKind(value);
                setType(null);
              }}
            />
            <FilterGroup label="Type" options={typeOptions} value={type} onChange={setType} />
            <FilterGroup label="Lifecycle" options={lifecycles} value={lifecycle} onChange={setLifecycle} />
            <FilterGroup label="Owner" options={owners} value={owner} onChange={setOwner} />
            <FilterGroup label="Tag" options={allTags} value={tag} onChange={setTag} />
          </View>
        )}
      </Card>

      <Card
        title={`${results.length} ${results.length === 1 ? 'entity' : 'entities'}`}
        subtitle={`of ${entities.length} in the catalog`}
        action={active > 0 || query ? <Button label="Clear" variant="secondary" onPress={clear} /> : undefined}>
        {results.length === 0 ? (
          <EmptyState icon="catalog" title="No entities match" text="Try removing a filter." />
        ) : (
          <View>
            {results.map((entity, index) => (
              <Pressable
                key={entity.name}
                accessibilityRole="link"
                onPress={() => router.push({ pathname: '/catalog/[name]', params: { name: entity.name } })}
                style={({ pressed }) => pressed && styles.pressed}>
                <ListRow
                  first={index === 0}
                  leading={<Icon name={kindIcon[entity.kind]} color={theme.textSecondary} />}
                  title={entity.title}
                  subtitle={`${entity.type} · ${entity.owner}`}
                  trailing={<StatusBadge label={entity.lifecycle} tone={lifecycleTone[entity.lifecycle]} />}
                />
              </Pressable>
            ))}
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  filterTitle: {
    flex: 1,
  },
  filters: {
    gap: Spacing.three,
  },
  pressed: {
    opacity: 0.6,
  },
});
