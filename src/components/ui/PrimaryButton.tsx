import { Pressable, Text } from 'react-native';
import { cn } from '../../utils/cn';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  className?: string;
};

export function PrimaryButton({
  label,
  onPress,
  disabled,
  className,
}: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={cn(
        'items-center rounded-2xl bg-brand-500 px-5 py-4',
        disabled && 'bg-slate-300',
        className,
      )}>
      <Text className="text-base font-semibold text-white">{label}</Text>
    </Pressable>
  );
}
