import { Rate } from 'ew-solid-ui';

interface StarRateProps {
  score: number;
  size?: number;
}

/** 使用 ew-solid-ui Rate 只读展示评分；半星由 Rate 按小数位自行处理 */
export default function StarRate(props: StarRateProps) {
  return (
    <Rate
      class="star-rate"
      value={props.score}
      count={5}
      size={props.size ?? 14}
      allowHalf
      allowClear={false}
      disabled
    />
  );
}