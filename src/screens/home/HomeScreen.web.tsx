import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ScreenShell } from '../../components/layout/ScreenShell';
import { useTranslation } from '../../hooks/useTranslation';
import { useAppState } from '../../store/AppStateContext';
import { CardTile } from '../../components/cards/CardTile';
import { CardDetailsModal } from '../../components/cards/CardDetailsModal';
import { CardItem } from '../../types';

export function HomeScreen() {
  const t = useTranslation();
  const { cards } = useAppState();
  const [selectedCard, setSelectedCard] = useState<CardItem | null>(null);

  const stats = useMemo(
    () => [
      { label: t.totalCards, value: String(cards.length) },
      { label: t.monitoredCards, value: String(cards.length) },
      {
        label: t.suspiciousAlerts,
        value: String(cards.filter(card => card.status !== 'Active').length),
      },
    ],
    [cards, t],
  );

  return (
    <ScreenShell scroll contentClassName="px-5 py-6">
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-3xl font-semibold text-slate-950 dark:text-white">
            {t.homeTitle}
          </Text>
          <Text className="mt-2 text-base text-slate-500 dark:text-slate-400">
            {t.homeSubtitle}
          </Text>
        </View>

        <SettingsEntry />
      </View>

      <View className="mt-6 flex-row gap-3">
        {stats.map(item => (
          <View
            key={item.label}
            className="flex-1 rounded-[24px] bg-white p-4 shadow-card dark:bg-slate-900">
            <Text className="text-sm text-slate-500 dark:text-slate-400">
              {item.label}
            </Text>
            <Text className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      <View className="mt-8">
        {cards.map(card => (
          <CardTile
            key={card.id}
            card={card}
            onPress={() => setSelectedCard(card)}
          />
        ))}
      </View>

      <CardDetailsModal
        card={selectedCard}
        visible={Boolean(selectedCard)}
        onClose={() => setSelectedCard(null)}
      />
    </ScreenShell>
  );
}

function SettingsEntry() {
  const { themeMode, setThemeMode } = useAppState();
  const t = useTranslation();

  return (
    <Pressable
      onPress={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
      className="rounded-full bg-white px-4 py-3 shadow-card dark:bg-slate-900">
      <Text className="text-sm font-medium text-slate-700 dark:text-slate-200">
        {t.settings}
      </Text>
    </Pressable>
  );
}
