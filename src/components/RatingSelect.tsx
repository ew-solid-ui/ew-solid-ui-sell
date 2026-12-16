import { Checkbox, ChipGroup, Flex } from 'ew-solid-ui';

interface SelectableRating {
  rateType: number;
  text: string;
}

interface RatingSelectProps {
  ratings: SelectableRating[];
  selectType: number;
  onlyContent: boolean;
  desc?: {
    all: string;
    positive: string;
    negative: string;
  };
  onSelect: (type: number) => void;
  onToggle: (onlyContent: boolean) => void;
}

const DEFAULT_DESC = {
  all: '全部',
  positive: '满意',
  negative: '不满意',
};

export default function RatingSelect(props: RatingSelectProps) {
  const desc = () => props.desc ?? DEFAULT_DESC;
  const positiveCount = () => props.ratings.filter((rating) => rating.rateType === 0).length;
  const negativeCount = () => props.ratings.filter((rating) => rating.rateType === 1).length;

  return (
    <Flex class="rating-select" vertical>
      <ChipGroup
        class="rating-select__chips"
        value={String(props.selectType)}
        options={[
          { value: '2', label: desc().all, count: props.ratings.length },
          { value: '0', label: desc().positive, count: positiveCount() },
          { value: '1', label: desc().negative, count: negativeCount() },
        ]}
        onChange={(value) => props.onSelect(Number(value))}
      />
      <Flex class="rating-select__toggle" align="center">
        <Checkbox
          checked={props.onlyContent}
          onChange={(checked) => props.onToggle(checked)}
          label="只看有内容的评价"
        />
      </Flex>
    </Flex>
  );
}