import { View } from 'react-native';
import type { SliderProps } from '@react-native-community/slider';

export default function RangeSlider({
  style,
  minimumValue,
  maximumValue,
  step,
  value,
  onValueChange,
  thumbTintColor,
  accessibilityLabel,
  inverted,
}: SliderProps) {
  return (
    <View style={style}>
      <input
        type="range"
        aria-label={accessibilityLabel}
        min={minimumValue}
        max={maximumValue}
        step={step || 'any'}
        value={value}
        dir={inverted ? 'rtl' : 'ltr'}
        onChange={(event) => onValueChange?.(event.currentTarget.valueAsNumber)}
        style={{ width: '100%', margin: 0, accentColor: thumbTintColor }}
      />
    </View>
  );
}
