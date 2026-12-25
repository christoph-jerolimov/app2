import { View } from 'react-native';

import { Card } from '@/components/dashboard/card';
import { Avatar, ListRow } from '@/components/dashboard/list-row';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Screen } from '@/components/screen';
import { team } from '@/data/demo';

export default function TeamScreen() {
  const online = team.filter((member) => member.online).length;

  return (
    <Screen>
      <Card title="Team" subtitle={`${team.length} members · ${online} online`}>
        <View>
          {team.map((member, index) => (
            <ListRow
              key={member.id}
              first={index === 0}
              leading={<Avatar name={member.name} />}
              title={member.name}
              subtitle={member.role}
              trailing={
                <StatusBadge
                  label={member.online ? 'Online' : 'Offline'}
                  tone={member.online ? 'good' : 'neutral'}
                />
              }
            />
          ))}
        </View>
      </Card>
    </Screen>
  );
}
