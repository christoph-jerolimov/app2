import { JsonForms } from '@jsonforms/react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { EmptyState } from '@/components/empty-state';
import { renderers } from '@/components/json-forms/renderers';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { Spacing, StatusColors } from '@/constants/theme';
import { getTemplate, templates, type Template } from '@/data/self-service';

function TemplateForm({ template }: { template: Template }) {
  const [data, setData] = useState(template.initialData);
  const [errorCount, setErrorCount] = useState(0);
  // Errors stay hidden until the first submit attempt, so an empty form is not all red.
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null);

  if (submitted) {
    return (
      <>
        <Card title="Request submitted" subtitle="Demo only: nothing was sent to a server">
          <ThemedText type="small">This is the data the form produced:</ThemedText>
          <CodeBlock code={JSON.stringify(submitted, null, 2)} />
        </Card>
        <Button
          label="Fill in again"
          variant="secondary"
          onPress={() => {
            setSubmitted(null);
            setAttempted(false);
            setData(template.initialData);
          }}
        />
      </>
    );
  }

  return (
    <>
      <Card title={template.title} subtitle={template.description}>
        <JsonForms
          schema={template.schema}
          uischema={template.uischema}
          // JSON Forms owns the form state. Passing each change back in as `data` can
          // overwrite a newer edit with an older snapshot, so only the start value goes in.
          data={template.initialData}
          renderers={renderers}
          validationMode={attempted ? 'ValidateAndShow' : 'ValidateAndHide'}
          onChange={(state) => {
            setData(state.data);
            setErrorCount(state.errors?.length ?? 0);
          }}
        />
      </Card>

      {attempted && errorCount > 0 && (
        <ThemedText type="small" style={{ color: StatusColors.critical }}>
          Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} before submitting.
        </ThemedText>
      )}

      <View style={styles.actions}>
        <Button
          label="Submit request"
          onPress={() => {
            setAttempted(true);
            if (errorCount === 0) setSubmitted(data);
          }}
        />
        <ThemedText type="small" themeColor="textSecondary">
          * required
        </ThemedText>
      </View>
    </>
  );
}

/** Pre-renders one page per template for the static web export. */
export function generateStaticParams() {
  return templates.map((template) => ({ template: template.id }));
}

export default function TemplateScreen() {
  const { template: id } = useLocalSearchParams<{ template: string }>();
  const template = getTemplate(id);

  if (!template) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState icon="selfService" title="Template not found" text={`There is no template "${id}".`} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: template.title }} />
      {/* The key resets the form state when another template is opened. */}
      <TemplateForm key={template.id} template={template} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    gap: Spacing.two,
  },
});
