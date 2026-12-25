import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { FilterGroup } from '@/components/ui/chips';
import { CodeBlock } from '@/components/ui/code-block';
import { Cell, Table, type Column } from '@/components/ui/table';
import { Spacing } from '@/constants/theme';
import { apiSpec, type ApiOperation, type ApiParameter, type HttpMethod } from '@/data/api-spec';
import { useTheme } from '@/hooks/use-theme';

/** Index into the categorical palette; the method name is always written next to the color. */
const methodSeries: Record<HttpMethod, number> = { GET: 0, POST: 2, PUT: 3, DELETE: 7 };

const parameterColumns: Column<ApiParameter>[] = [
  { key: 'name', title: 'Name', width: 150, render: (p) => <Cell mono>{p.name}{p.required ? ' *' : ''}</Cell> },
  { key: 'in', title: 'In', width: 70, render: (p) => <Cell>{p.in}</Cell> },
  { key: 'type', title: 'Type', width: 80, render: (p) => <Cell>{p.type}</Cell> },
  { key: 'description', title: 'Description', width: 360, render: (p) => <Cell>{p.description}</Cell> },
];

const json = (value: unknown) => JSON.stringify(value, null, 2);

function MethodBadge({ method }: { method: HttpMethod }) {
  const theme = useTheme();
  return (
    <ThemedView type="backgroundSelected" style={styles.method}>
      <View style={[styles.methodDot, { backgroundColor: theme.series[methodSeries[method]] }]} />
      <ThemedText type="code">{method}</ThemedText>
    </ThemedView>
  );
}

function Operation({ operation }: { operation: ApiOperation }) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <ThemedView type="backgroundElement" style={styles.operation}>
      <Pressable
        onPress={() => setOpen((value) => !value)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${operation.method} ${operation.path}, ${operation.summary}`}
        style={styles.operationHeader}>
        <MethodBadge method={operation.method} />
        <View style={styles.operationText}>
          <ThemedText type="code">{operation.path}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {operation.summary}
          </ThemedText>
        </View>
        <Icon name={open ? 'collapse' : 'expand'} size={20} color={theme.textSecondary} />
      </Pressable>

      {open && (
        <View style={styles.operationBody}>
          <ThemedText type="small">{operation.description}</ThemedText>

          <ThemedText type="smallBold">Parameters</ThemedText>
          <Table
            columns={parameterColumns}
            rows={operation.parameters}
            rowKey={(parameter) => parameter.name}
            emptyText="No parameters."
          />

          {operation.requestExample !== undefined && (
            <>
              <ThemedText type="smallBold">Request body</ThemedText>
              <CodeBlock code={json(operation.requestExample)} />
            </>
          )}

          <ThemedText type="smallBold">Responses</ThemedText>
          {operation.responses.map((response) => (
            <View key={response.status} style={styles.response}>
              <ThemedText type="small">
                <ThemedText type="code">{response.status}</ThemedText> {response.description}
              </ThemedText>
              {response.example !== undefined && <CodeBlock code={json(response.example)} />}
            </View>
          ))}
        </View>
      )}
    </ThemedView>
  );
}

export default function ApiDocsScreen() {
  const [tag, setTag] = useState<string | null>(null);
  const tags = apiSpec.tags.filter((t) => !tag || t === tag);

  return (
    <Screen>
      <Card title={`${apiSpec.title} ${apiSpec.version}`} subtitle={apiSpec.description}>
        <View style={styles.servers}>
          {apiSpec.servers.map((server) => (
            <View key={server.url}>
              <ThemedText type="small" themeColor="textSecondary">
                {server.description}
              </ThemedText>
              <ThemedText type="code" selectable>
                {server.url}
              </ThemedText>
            </View>
          ))}
        </View>
      </Card>

      <FilterGroup label="Tag" options={apiSpec.tags} value={tag} onChange={setTag} />

      {tags.map((group) => (
        <View key={group} style={styles.group}>
          <ThemedText type="smallBold">{group}</ThemedText>
          {apiSpec.operations
            .filter((operation) => operation.tag === group)
            .map((operation) => (
              <Operation key={operation.id} operation={operation} />
            ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  servers: {
    gap: Spacing.two,
  },
  group: {
    gap: Spacing.two,
  },
  operation: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
  },
  operationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  operationText: {
    flex: 1,
    gap: Spacing.half,
  },
  operationBody: {
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + Spacing.half,
    width: 84,
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
  },
  methodDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  response: {
    gap: Spacing.two,
  },
});
