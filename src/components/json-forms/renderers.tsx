import {
  and,
  isBooleanControl,
  isEnumControl,
  isIntegerControl,
  isMultiLineControl,
  isNumberControl,
  isStringControl,
  optionIs,
  or,
  rankWith,
  uiTypeIs,
  type ControlProps,
  type GroupLayout,
  type JsonFormsRendererRegistryEntry,
  type LayoutProps,
  type OwnPropsOfEnum,
} from '@jsonforms/core';
import {
  JsonFormsDispatch,
  withJsonFormsControlProps,
  withJsonFormsEnumProps,
  withJsonFormsLayoutProps,
} from '@jsonforms/react';
import { useState, type ReactNode } from 'react';
import { StyleSheet, Switch, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Chip } from '@/components/ui/chips';
import { Spacing, StatusColors } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * React Native renderers for JSON Forms. JSON Forms itself resolves the schema, tracks the
 * data and validates it; these components only draw each control and layout.
 */

type FieldProps = Pick<ControlProps, 'label' | 'description' | 'errors' | 'required'> & {
  children: ReactNode;
  /** Put the control next to the label instead of below it. */
  inline?: boolean;
};

function Field({ label, description, errors, required, inline, children }: FieldProps) {
  const text = (
    <View style={styles.fieldText}>
      <ThemedText type="smallBold">
        {label}
        {required ? ' *' : ''}
      </ThemedText>
      {description ? (
        <ThemedText type="small" themeColor="textSecondary">
          {description}
        </ThemedText>
      ) : null}
    </View>
  );

  return (
    <View style={styles.field}>
      {inline ? (
        <View style={styles.inline}>
          {text}
          {children}
        </View>
      ) : (
        <>
          {text}
          {children}
        </>
      )}
      {errors ? (
        <ThemedText type="small" style={{ color: StatusColors.critical }}>
          {errors}
        </ThemedText>
      ) : null}
    </View>
  );
}

function useInputStyle(hasError: boolean) {
  const theme = useTheme();
  return [
    styles.input,
    {
      color: theme.text,
      backgroundColor: theme.background,
      borderColor: hasError ? StatusColors.critical : theme.border,
    },
  ];
}

function TextControl(props: ControlProps) {
  const theme = useTheme();
  const inputStyle = useInputStyle(!!props.errors);
  const multiline = !!props.uischema.options?.multi;
  if (!props.visible) return null;

  return (
    <Field {...props}>
      <TextInput
        value={props.data ?? ''}
        // An empty field is "not set", so required validation can catch it.
        onChangeText={(text) => props.handleChange(props.path, text === '' ? undefined : text)}
        editable={props.enabled}
        multiline={multiline}
        accessibilityLabel={props.label}
        autoCapitalize="none"
        placeholderTextColor={theme.textSecondary}
        style={[inputStyle, multiline && styles.multiline]}
      />
    </Field>
  );
}

function NumberControl(props: ControlProps) {
  const inputStyle = useInputStyle(!!props.errors);
  // Keep the raw text so that intermediate input such as "1." is not lost.
  const [text, setText] = useState(props.data === undefined ? '' : String(props.data));
  if (!props.visible) return null;

  return (
    <Field {...props}>
      <TextInput
        value={text}
        onChangeText={(next) => {
          setText(next);
          const value = Number(next.replace(',', '.'));
          props.handleChange(props.path, next.trim() === '' || Number.isNaN(value) ? undefined : value);
        }}
        editable={props.enabled}
        keyboardType="numeric"
        accessibilityLabel={props.label}
        style={inputStyle}
      />
    </Field>
  );
}

function BooleanControl(props: ControlProps) {
  if (!props.visible) return null;

  return (
    <Field {...props} inline>
      <Switch
        value={!!props.data}
        onValueChange={(value) => props.handleChange(props.path, value)}
        disabled={!props.enabled}
        accessibilityLabel={props.label}
      />
    </Field>
  );
}

function EnumControl(props: ControlProps & OwnPropsOfEnum) {
  if (!props.visible) return null;

  return (
    <Field {...props}>
      <View style={styles.options} accessibilityRole="radiogroup">
        {(props.options ?? []).map((option) => (
          <Chip
            key={String(option.value)}
            label={option.label}
            selected={props.data === option.value}
            onPress={() =>
              props.handleChange(props.path, props.data === option.value ? undefined : option.value)
            }
          />
        ))}
      </View>
    </Field>
  );
}

function renderElements(
  { uischema, schema, path, enabled, renderers, cells }: LayoutProps,
  direction: 'column' | 'row' = 'column',
) {
  const elements = 'elements' in uischema ? (uischema as GroupLayout).elements : [];
  return elements.map((element, index) => (
    <View key={index} style={direction === 'row' && styles.column}>
      <JsonFormsDispatch
        uischema={element}
        schema={schema}
        path={path}
        enabled={enabled}
        renderers={renderers}
        cells={cells}
      />
    </View>
  ));
}

function VerticalLayout(props: LayoutProps) {
  if (!props.visible) return null;
  return <View style={styles.vertical}>{renderElements(props)}</View>;
}

function HorizontalLayout(props: LayoutProps) {
  if (!props.visible) return null;
  return <View style={styles.horizontal}>{renderElements(props, 'row')}</View>;
}

function Group(props: LayoutProps) {
  const theme = useTheme();
  if (!props.visible) return null;

  return (
    <View style={[styles.group, { borderColor: theme.border }]}>
      <ThemedText type="small" themeColor="textSecondary">
        {(props.uischema as GroupLayout).label}
      </ThemedText>
      <View style={styles.vertical}>{renderElements(props)}</View>
    </View>
  );
}

/** Shown for schema features this demo has no renderer for, instead of crashing. */
function Unsupported() {
  return (
    <ThemedText type="small" themeColor="textSecondary">
      This field type is not supported in the demo.
    </ThemedText>
  );
}

export const renderers: JsonFormsRendererRegistryEntry[] = [
  { tester: rankWith(1, () => true), renderer: Unsupported },
  { tester: rankWith(2, isStringControl), renderer: withJsonFormsControlProps(TextControl) },
  { tester: rankWith(3, and(isStringControl, optionIs('multi', true))), renderer: withJsonFormsControlProps(TextControl) },
  { tester: rankWith(3, isMultiLineControl), renderer: withJsonFormsControlProps(TextControl) },
  { tester: rankWith(2, or(isNumberControl, isIntegerControl)), renderer: withJsonFormsControlProps(NumberControl) },
  { tester: rankWith(2, isBooleanControl), renderer: withJsonFormsControlProps(BooleanControl) },
  { tester: rankWith(4, isEnumControl), renderer: withJsonFormsEnumProps(EnumControl) },
  { tester: rankWith(2, uiTypeIs('VerticalLayout')), renderer: withJsonFormsLayoutProps(VerticalLayout) },
  { tester: rankWith(2, uiTypeIs('HorizontalLayout')), renderer: withJsonFormsLayoutProps(HorizontalLayout) },
  { tester: rankWith(2, uiTypeIs('Group')), renderer: withJsonFormsLayoutProps(Group) },
];


const styles = StyleSheet.create({
  field: {
    gap: Spacing.one + Spacing.half,
  },
  fieldText: {
    flexShrink: 1,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.two + Spacing.one,
    paddingVertical: Spacing.two,
    fontSize: 16,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  vertical: {
    gap: Spacing.three,
  },
  horizontal: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  column: {
    flex: 1,
  },
  group: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.three,
  },
});
