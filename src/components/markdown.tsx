import { useRouter, type Href } from 'expo-router';
import { marked, type Token, type Tokens } from 'marked';
import type { ReactNode } from 'react';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { CodeBlock } from '@/components/ui/code-block';
import { Fonts, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Renders Markdown with native components. `marked` only tokenizes the text;
 * no HTML is produced, so this works the same on Android, iOS and web.
 */
export function Markdown({ content }: { content: string }) {
  const tokens = marked.lexer(content.trim());
  return <View style={styles.root}>{tokens.map((token, index) => <Block key={index} token={token} />)}</View>;
}

function Block({ token }: { token: Token }) {
  const theme = useTheme();

  switch (token.type) {
    case 'heading': {
      const heading = token as Tokens.Heading;
      const style = heading.depth === 1 ? styles.h1 : heading.depth === 2 ? styles.h2 : styles.h3;
      return (
        <ThemedText accessibilityRole="header" style={style}>
          <Inline tokens={heading.tokens} />
        </ThemedText>
      );
    }
    case 'paragraph':
      return (
        <ThemedText style={styles.paragraph}>
          <Inline tokens={(token as Tokens.Paragraph).tokens} />
        </ThemedText>
      );
    case 'text': {
      // Text directly inside a list item.
      const text = token as Tokens.Text;
      return (
        <ThemedText style={styles.paragraph}>
          {text.tokens ? <Inline tokens={text.tokens} /> : text.text}
        </ThemedText>
      );
    }
    case 'list': {
      const list = token as Tokens.List;
      const start = typeof list.start === 'number' ? list.start : 1;
      return (
        <View style={styles.list}>
          {list.items.map((item, index) => (
            <View key={index} style={styles.listItem}>
              <ThemedText style={styles.bullet} themeColor="textSecondary">
                {list.ordered ? `${start + index}.` : '•'}
              </ThemedText>
              <View style={styles.listContent}>
                {item.tokens.map((child, childIndex) => (
                  <Block key={childIndex} token={child} />
                ))}
              </View>
            </View>
          ))}
        </View>
      );
    }
    case 'code':
      return <CodeBlock code={(token as Tokens.Code).text} />;
    case 'blockquote':
      return (
        <View style={[styles.quote, { borderLeftColor: theme.accent, backgroundColor: theme.backgroundElement }]}>
          {(token as Tokens.Blockquote).tokens.map((child, index) => (
            <Block key={index} token={child} />
          ))}
        </View>
      );
    case 'table': {
      const table = token as Tokens.Table;
      const row = (cells: Tokens.TableCell[], header: boolean, key: number | string) => (
        <View
          key={key}
          style={[styles.tableRow, { borderBottomColor: theme.border, borderBottomWidth: header ? 1 : StyleSheet.hairlineWidth }]}>
          {cells.map((cell, index) => (
            <ThemedText key={index} type={header ? 'smallBold' : 'small'} style={styles.tableCell}>
              <Inline tokens={cell.tokens} />
            </ThemedText>
          ))}
        </View>
      );
      return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            {row(table.header, true, 'header')}
            {table.rows.map((cells, index) => row(cells, false, index))}
          </View>
        </ScrollView>
      );
    }
    case 'hr':
      return <View style={[styles.rule, { backgroundColor: theme.border }]} />;
    default:
      return null;
  }
}

function Inline({ tokens }: { tokens: Token[] }): ReactNode {
  const theme = useTheme();
  const router = useRouter();

  return tokens.map((token, index) => {
    switch (token.type) {
      case 'strong':
        return (
          <ThemedText key={index} style={styles.strong}>
            <Inline tokens={(token as Tokens.Strong).tokens} />
          </ThemedText>
        );
      case 'em':
        return (
          <ThemedText key={index} style={styles.em}>
            <Inline tokens={(token as Tokens.Em).tokens} />
          </ThemedText>
        );
      case 'codespan':
        return (
          <ThemedText key={index} style={[styles.codespan, { backgroundColor: theme.backgroundSelected }]}>
            {(token as Tokens.Codespan).text}
          </ThemedText>
        );
      case 'link': {
        const link = token as Tokens.Link;
        // Links starting with "/" stay in the app, everything else opens in the browser.
        const open = () =>
          link.href.startsWith('/') ? router.push(link.href as Href) : Linking.openURL(link.href);
        return (
          <ThemedText key={index} accessibilityRole="link" onPress={open} style={{ color: theme.accent }}>
            <Inline tokens={link.tokens} />
          </ThemedText>
        );
      }
      case 'br':
        return '\n';
      case 'text': {
        const text = token as Tokens.Text;
        return text.tokens ? <Inline key={index} tokens={text.tokens} /> : text.text;
      }
      default:
        return 'text' in token ? token.text : token.raw;
    }
  });
}

const inherit = { fontSize: undefined, lineHeight: undefined, fontWeight: undefined } as const;

const styles = StyleSheet.create({
  root: {
    gap: Spacing.three,
  },
  h1: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: 700,
  },
  h2: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 700,
    marginTop: Spacing.two,
  },
  h3: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: 700,
  },
  paragraph: {
    fontWeight: 400,
  },
  strong: {
    ...inherit,
    fontWeight: 700,
  },
  em: {
    ...inherit,
    fontStyle: 'italic',
  },
  codespan: {
    ...inherit,
    fontFamily: Fonts.mono,
    fontSize: 14,
  },
  list: {
    gap: Spacing.one,
  },
  listItem: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  bullet: {
    minWidth: 20,
    fontWeight: 400,
  },
  listContent: {
    flex: 1,
    gap: Spacing.one,
  },
  quote: {
    borderLeftWidth: 3,
    borderRadius: Spacing.one,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCell: {
    width: 140,
    paddingVertical: Spacing.two,
    paddingRight: Spacing.three,
  },
  rule: {
    height: 1,
  },
});
