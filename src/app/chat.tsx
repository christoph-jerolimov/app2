import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Chip } from '@/components/ui/chips';
import { MaxContentWidth, noFocusRing, Spacing } from '@/constants/theme';
import { botName, getReply, initialMessages, suggestions, type ChatMessage } from '@/data/chat';
import { useTheme } from '@/hooks/use-theme';

const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export default function ChatScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [focused, setFocused] = useState(false);
  const list = useRef<FlatList<ChatMessage>>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (text: string) => {
    const message = text.trim();
    if (!message || typing) return;
    setMessages((prev) => [...prev, { id: `m${prev.length + 1}`, from: 'me', text: message, time: now() }]);
    setDraft('');
    setTyping(true);
    // The "bot" is a keyword lookup; the delay only imitates a reply being written.
    timer.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `m${prev.length + 1}`, from: 'bot', text: getReply(message), time: now() },
      ]);
      setTyping(false);
    }, 900);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={64}>
      <FlatList
        ref={list}
        data={messages}
        keyExtractor={(message) => message.id}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => list.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => {
          const mine = item.from === 'me';
          return (
            <View style={[styles.messageRow, mine ? styles.mine : styles.theirs]}>
              <View
                style={[
                  styles.bubble,
                  { backgroundColor: mine ? theme.accent : theme.backgroundElement },
                  mine ? styles.bubbleMine : styles.bubbleTheirs,
                ]}>
                <ThemedText type="small" style={{ color: mine ? theme.onAccent : theme.text }}>
                  {item.text}
                </ThemedText>
              </View>
              <ThemedText style={styles.time} themeColor="textSecondary">
                {mine ? 'You' : botName} · {item.time}
              </ThemedText>
            </View>
          );
        }}
        ListFooterComponent={
          typing ? (
            <ThemedText type="small" themeColor="textSecondary" style={styles.typing}>
              {botName} is typing…
            </ThemedText>
          ) : undefined
        }
      />

      <View style={[styles.footer, { borderTopColor: theme.border, paddingBottom: Spacing.two + insets.bottom }]}>
        <View style={styles.footerContent}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestions}>
            {suggestions.map((suggestion) => (
              <Chip key={suggestion} label={suggestion} onPress={() => send(suggestion)} />
            ))}
          </ScrollView>
          <View style={styles.inputRow}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={() => send(draft)}
              placeholder="Message Platform Bot"
              placeholderTextColor={theme.textSecondary}
              accessibilityLabel="Message"
              returnKeyType="send"
              submitBehavior="submit"
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={[
                styles.input,
                noFocusRing,
                {
                  color: theme.text,
                  backgroundColor: theme.backgroundElement,
                  borderColor: focused ? theme.accent : 'transparent',
                },
              ]}
            />
            <Pressable
              onPress={() => send(draft)}
              disabled={!draft.trim() || typing}
              accessibilityRole="button"
              accessibilityLabel="Send message"
              style={[styles.send, { backgroundColor: theme.accent, opacity: !draft.trim() || typing ? 0.4 : 1 }]}>
              <Icon name="send" size={20} color={theme.onAccent} />
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  messages: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.three,
    gap: Spacing.three,
  },
  messageRow: {
    maxWidth: '85%',
    gap: Spacing.half,
  },
  mine: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  theirs: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  bubbleMine: {
    borderBottomRightRadius: Spacing.one,
  },
  bubbleTheirs: {
    borderBottomLeftRadius: Spacing.one,
  },
  time: {
    fontSize: 12,
    lineHeight: 16,
  },
  typing: {
    marginTop: Spacing.three,
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.three,
    alignItems: 'center',
  },
  footerContent: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.two,
  },
  suggestions: {
    gap: Spacing.two,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderRadius: 22,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
    borderWidth: 2,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
