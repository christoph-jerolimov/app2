import { View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

const faqs = [
  {
    question: 'How do I refund an order?',
    answer: 'Open the order, choose Refund and confirm the amount.',
  },
  {
    question: 'Can I invite more team members?',
    answer: 'Yes, the Business plan includes up to 10 seats.',
  },
  {
    question: 'Where does this data come from?',
    answer: 'Everything in this app is static demo content from src/data/demo.ts.',
  },
];

export default function HelpScreen() {
  return (
    <Screen>
      <Card title="Frequently asked questions">
        <View>
          {faqs.map((faq, index) => (
            <ListRow key={faq.question} first={index === 0} title={faq.question} subtitle={faq.answer} />
          ))}
        </View>
      </Card>

      <Card title="Contact support">
        <ThemedText type="small" themeColor="textSecondary">
          Demo placeholder: add your support email or chat link here.
        </ThemedText>
      </Card>
    </Screen>
  );
}
