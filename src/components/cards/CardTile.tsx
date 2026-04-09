import { Pressable, Text, View } from 'react-native';
import { CardItem } from '../../types';

type CardTileProps = {
  card: CardItem;
  onPress: () => void;
};

export function CardTile({ card, onPress }: CardTileProps) {
  return (
    <Pressable
      onPress={onPress}
      className="mb-4 overflow-hidden rounded-[28px] bg-slate-900 p-5 shadow-card">
      <View className="flex-row items-start justify-between">
        <View>
          <Text className="text-lg font-semibold text-white">{card.title}</Text>
          <Text className="mt-1 text-sm text-slate-300">{card.holder}</Text>
        </View>
        <View className="rounded-full bg-white/15 px-3 py-1">
          <Text className="text-xs font-medium text-white">{card.status}</Text>
        </View>
      </View>

      <View className="mt-10">
        <Text className="text-2xl font-semibold tracking-[4px] text-white">
          **** {card.last4}
        </Text>
      </View>

      <View className="mt-6 flex-row justify-between">
        <View>
          <Text className="text-xs uppercase tracking-[2px] text-slate-400">
            Limit
          </Text>
          <Text className="mt-2 text-base font-semibold text-white">
            {card.limit}
          </Text>
        </View>
        <View>
          <Text className="text-xs uppercase tracking-[2px] text-slate-400">
            Spent
          </Text>
          <Text className="mt-2 text-base font-semibold text-white">
            {card.spent}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
