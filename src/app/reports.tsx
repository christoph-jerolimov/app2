import { View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { ListRow } from '@/components/dashboard/list-row';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { reports } from '@/data/demo';
import { useTheme } from '@/hooks/use-theme';

export default function ReportsScreen() {
  const theme = useTheme();

  return (
    <Screen>
      <Card title="Reports" subtitle="Demo entries, nothing is downloaded">
        <View>
          {reports.map((report, index) => (
            <ListRow
              key={report.id}
              first={index === 0}
              leading={<Icon name="reports" color={theme.textSecondary} />}
              title={report.title}
              subtitle={`${report.period} · ${report.size}`}
              trailing={<Icon name="download" color={theme.accent} />}
            />
          ))}
        </View>
      </Card>
    </Screen>
  );
}
