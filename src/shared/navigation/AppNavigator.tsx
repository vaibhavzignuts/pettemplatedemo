import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CompanionSelectorScreen } from '../../features/companions/screens/CompanionSelectorScreen';
import { TimelineScreen } from '../../features/timeline/screens/TimelineScreen';
import { AppointmentDetailScreen } from '../../features/timeline/screens/AppointmentDetailScreen';
import { TaskDetailScreen } from '../../features/timeline/screens/TaskDetailScreen';
import { FormDetailScreen } from '../../features/timeline/screens/FormDetailScreen';
import { DocumentDetailScreen } from '../../features/timeline/screens/DocumentDetailScreen';
import type { RootStackParamList } from '../../features/timeline/types/navigation';

// ─── App Navigator ────────────────────────────────────────────────────────────

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="CompanionSelector"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#F8FAFC' },
        }}>
        <Stack.Screen
          name="CompanionSelector"
          component={CompanionSelectorScreen}
        />
        <Stack.Screen
          name="Timeline"
          component={TimelineScreen}
        />
        <Stack.Screen
          name="AppointmentDetail"
          component={AppointmentDetailScreen}
        />
        <Stack.Screen
          name="TaskDetail"
          component={TaskDetailScreen}
        />
        <Stack.Screen
          name="FormDetail"
          component={FormDetailScreen}
        />
        <Stack.Screen
          name="DocumentDetail"
          component={DocumentDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
