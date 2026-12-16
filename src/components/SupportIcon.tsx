import { EWImage } from 'ew-solid-ui';
import { asset } from '../utils/asset';

const SUPPORT_ICONS: Record<number, string> = {
  0: 'decrease',
  1: 'discount',
  2: 'special',
  3: 'invoice',
  4: 'guarantee',
};

interface SupportIconProps {
  type: number;
  size?: number;
}

export default function SupportIcon(props: SupportIconProps) {
  const icon = () => SUPPORT_ICONS[props.type] ?? 'decrease';

  return (
    <EWImage
      class="support-icon"
      src={asset(`/assets/support/${icon()}@3x.png`)}
      width={props.size ?? 16}
      height={props.size ?? 16}
      alt=""
      plain
    />
  );
}