import { Badge } from 'ew-solid-ui';

interface BubbleProps {
  count: number;
  class?: string;
}

/** 数量气泡，基于 ew-solid-ui Badge 定制为红色渐变胶囊 */
export default function Bubble(props: BubbleProps) {
  return <Badge class={`count-badge ${props.class ?? ''}`} tone="danger" label={String(props.count)} />;
}