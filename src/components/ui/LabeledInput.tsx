import { Text, TextInput, View } from 'react-native';

type LabeledInputProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'email-address' | 'numeric';
};

export function LabeledInput({
  label,
  value,
  placeholder,
  onChangeText,
  keyboardType = 'default',
}: LabeledInputProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-slate-600 dark:text-slate-300">
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        keyboardType={keyboardType}
        autoCapitalize="none"
        className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      />
    </View>
  );
}
