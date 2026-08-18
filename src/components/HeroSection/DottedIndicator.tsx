import { Circle, Svg } from "react-native-svg";
import { View } from "react-native";

type DottedIndicatorProps = {
  total: number;
  active: number;
};

export function DottedIndicator({ total, active }: DottedIndicatorProps) {
  const dotRadius = 6;
  const gap = 20;
  const totalWidth = total * (dotRadius * 2 + gap) - gap;
  const height = dotRadius * 2 + 8;

  return (
    <View className="flex-row items-center justify-center -mt-4 z-10">
      <Svg
        width={totalWidth}
        height={height}
        viewBox={`0 0 ${totalWidth} ${height}`}
      >
        {Array.from({ length: total }).map((_, i) => (
          <Circle
            key={`dot-${i}`}
            cx={i * (dotRadius * 2 + gap) + dotRadius}
            cy={height / 2}
            r={dotRadius}
            fill="none"
            stroke={i === active ? "#B8E986" : "#E8E8E8"}
            strokeWidth="1.5"
            strokeDasharray="2,2"
            strokeLinecap="round"
          />
        ))}
      </Svg>
    </View>
  );
}
