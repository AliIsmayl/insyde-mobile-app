import { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from '../../utils/cn';

type ScreenShellProps = PropsWithChildren<{
  scroll?: boolean;
  className?: string;
  contentClassName?: string;
}>;

export function ScreenShell({
  children,
  scroll = false,
  className,
  contentClassName,
}: ScreenShellProps) {
  const rootClassName = cn('flex-1 bg-slate-50 dark:bg-slate-950', className);
  const innerClassName = cn('flex-grow px-5 py-6', contentClassName);

  if (scroll) {
    return (
      <SafeAreaView className={rootClassName}>
        <ScrollView
          contentContainerClassName={innerClassName}
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={rootClassName}>
      <View className={innerClassName}>{children}</View>
    </SafeAreaView>
  );
}
