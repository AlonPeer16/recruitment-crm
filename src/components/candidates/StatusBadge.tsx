import { Badge } from '../ui/Badge';
import { STATUS_CONFIG } from '../../constants';
import type { RecruitmentStatus } from '../../types';

interface Props {
  status: RecruitmentStatus;
}

export function StatusBadge({ status }: Props) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge className={`${config.bgColor} ${config.textColor}`}>
      {config.label}
    </Badge>
  );
}
