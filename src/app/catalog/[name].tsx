import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BarChart } from '@/components/dashboard/bar-chart';
import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { ShareBars } from '@/components/dashboard/share-bars';
import { StatTile } from '@/components/dashboard/stat-tile';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { EmptyState } from '@/components/empty-state';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chips';
import { SegmentedTabs } from '@/components/ui/segmented-tabs';
import { Cell, Table, type Column } from '@/components/ui/table';
import { Spacing } from '@/constants/theme';
import {
  buildStatusTone,
  entities,
  getConsumers,
  getDependents,
  getEntity,
  getMetrics,
  getProviders,
  getSystemMembers,
  kindIcon,
  lifecycleTone,
  type Build,
  type Entity,
} from '@/data/catalog';
import { getDocPage } from '@/data/docs';
import { useTheme } from '@/hooks/use-theme';

type Tab = 'Overview' | 'CI/CD' | 'API' | 'Dependencies' | 'Docs';

function tabsFor(entity: Entity): Tab[] {
  if (entity.kind === 'Component') return ['Overview', 'CI/CD', 'API', 'Dependencies', 'Docs'];
  if (entity.kind === 'API') return ['Overview', 'API', 'Docs'];
  return ['Overview', 'Dependencies', 'Docs'];
}

const buildColumns: Column<Build>[] = [
  { key: 'id', title: 'Build', width: 80, render: (build) => <Cell bold>{build.id}</Cell> },
  { key: 'status', title: 'Status', width: 120, render: (build) => <StatusBadge label={build.status} tone={buildStatusTone[build.status]} /> },
  { key: 'branch', title: 'Branch', width: 190, render: (build) => <Cell>{build.branch}</Cell> },
  { key: 'commit', title: 'Commit', width: 90, render: (build) => <Cell mono>{build.commit}</Cell> },
  { key: 'duration', title: 'Duration', width: 90, render: (build) => <Cell>{build.duration}</Cell> },
  { key: 'when', title: 'Started', width: 110, render: (build) => <Cell>{build.when}</Cell> },
];

const entityColumns: Column<Entity>[] = [
  { key: 'title', title: 'Name', width: 190, render: (entity) => <Cell bold>{entity.title}</Cell> },
  { key: 'kind', title: 'Kind', width: 110, render: (entity) => <Cell>{entity.kind}</Cell> },
  { key: 'type', title: 'Type', width: 100, render: (entity) => <Cell>{entity.type}</Cell> },
  { key: 'owner', title: 'Owner', width: 150, render: (entity) => <Cell>{entity.owner}</Cell> },
  { key: 'lifecycle', title: 'Lifecycle', width: 150, render: (entity) => <StatusBadge label={entity.lifecycle} tone={lifecycleTone[entity.lifecycle]} /> },
];

const resolve = (names: string[]) => names.map(getEntity).filter((entity) => entity !== undefined);

/** Pre-renders one page per entity for the static web export. */
export function generateStaticParams() {
  return entities.map((entity) => ({ name: entity.name }));
}

export default function EntityScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const theme = useTheme();
  const router = useRouter();
  const entity = getEntity(name);
  const [tab, setTab] = useState<Tab>('Overview');

  if (!entity) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState icon="catalog" title="Entity not found" text={`There is no "${name}" in the catalog.`} />
      </Screen>
    );
  }

  const metrics = getMetrics(entity);
  const tabs = tabsFor(entity);
  const activeTab = tabs.includes(tab) ? tab : 'Overview';
  const open = (target: Entity) => {
    setTab('Overview');
    router.push({ pathname: '/catalog/[name]', params: { name: target.name } });
  };
  const doc = entity.docs ? getDocPage(entity.docs) : undefined;

  return (
    <Screen>
      <Stack.Screen options={{ title: entity.title }} />

      <View style={styles.header}>
        <Icon name={kindIcon[entity.kind]} size={28} color={theme.textSecondary} />
        <View style={styles.headerText}>
          <ThemedText style={styles.title}>{entity.title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {entity.kind} · {entity.type} · {entity.name}
          </ThemedText>
        </View>
      </View>

      <SegmentedTabs tabs={tabs} value={activeTab} onChange={setTab} />

      {activeTab === 'Overview' && (
        <>
          <Card title="About">
            <ThemedText type="small">{entity.description}</ThemedText>
            <View>
              <ListRow first title="Owner" trailing={<ThemedText type="small">{entity.owner}</ThemedText>} />
              <ListRow title="System" trailing={<ThemedText type="small">{entity.system}</ThemedText>} />
              <ListRow
                title="Lifecycle"
                trailing={<StatusBadge label={entity.lifecycle} tone={lifecycleTone[entity.lifecycle]} />}
              />
            </View>
            <View style={styles.tags}>
              {entity.tags.map((tag) => (
                <Chip key={tag} label={tag} />
              ))}
            </View>
          </Card>

          {entity.kind === 'System' ? (
            <Card title="Members" subtitle="Entities that belong to this system">
              <Table columns={entityColumns} rows={getSystemMembers(entity.name)} rowKey={(row) => row.name} onRowPress={open} />
            </Card>
          ) : (
            <View style={styles.tiles}>
              <StatTile label="Uptime, 30 days" value={metrics.uptime} />
              {entity.kind === 'Component' && <StatTile label="Test coverage" value={metrics.coverage} />}
              <StatTile label="Open incidents" value={String(metrics.openIncidents)} />
            </View>
          )}

          {metrics.languages.length > 0 && (
            <Card title="Languages" subtitle="Share of the code base">
              <ShareBars data={metrics.languages} />
            </Card>
          )}
        </>
      )}

      {activeTab === 'CI/CD' && (
        <>
          <Card title="Deployments" subtitle="Production deployments per week">
            <BarChart data={metrics.deployments} formatValue={(value) => `${value} deployments`} />
          </Card>
          <Card title="Build duration" subtitle="Average minutes per week">
            <BarChart data={metrics.buildMinutes} formatValue={(value) => `${value} min`} />
          </Card>
          <Card title="Recent builds">
            <Table columns={buildColumns} rows={metrics.builds} rowKey={(build) => build.id} />
          </Card>
        </>
      )}

      {activeTab === 'API' && (
        <>
          {entity.kind === 'API' ? (
            <>
              <Card title="Definition" subtitle={`Format: ${entity.type}`}>
                <ThemedText type="small" themeColor="textSecondary">
                  The demo ships one rendered definition, the Orders API.
                </ThemedText>
                <Button label="Open API docs" onPress={() => router.push('/api-docs')} />
              </Card>
              <Card title="Providers">
                <Table columns={entityColumns} rows={getProviders(entity.name)} rowKey={(row) => row.name} onRowPress={open} emptyText="No component provides this API." />
              </Card>
              <Card title="Consumers">
                <Table columns={entityColumns} rows={getConsumers(entity.name)} rowKey={(row) => row.name} onRowPress={open} emptyText="No component consumes this API." />
              </Card>
            </>
          ) : (
            <>
              <Card title="Provided APIs">
                <Table columns={entityColumns} rows={resolve(entity.providesApis)} rowKey={(row) => row.name} onRowPress={open} emptyText="This component provides no APIs." />
              </Card>
              <Card title="Consumed APIs">
                <Table columns={entityColumns} rows={resolve(entity.consumesApis)} rowKey={(row) => row.name} onRowPress={open} emptyText="This component consumes no APIs." />
              </Card>
            </>
          )}
        </>
      )}

      {activeTab === 'Dependencies' && (
        <>
          <Card title="Depends on" subtitle="What this entity needs to work">
            <Table columns={entityColumns} rows={resolve(entity.dependsOn)} rowKey={(row) => row.name} onRowPress={open} emptyText="No dependencies." />
          </Card>
          <Card title="Dependents" subtitle="What breaks when this entity is down">
            <Table columns={entityColumns} rows={getDependents(entity.name)} rowKey={(row) => row.name} onRowPress={open} emptyText="Nothing depends on this entity." />
          </Card>
        </>
      )}

      {activeTab === 'Docs' && (
        <Card title="Documentation">
          {doc ? (
            <>
              <View>
                <ThemedText type="smallBold">{doc.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {doc.summary}
                </ThemedText>
              </View>
              <Button
                label="Read the docs"
                onPress={() => router.push({ pathname: '/docs/[slug]', params: { slug: doc.slug } })}
              />
            </>
          ) : (
            <EmptyState icon="docs" title="No docs yet" text="This entity has no tech docs page." />
          )}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: 700,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
});
