import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity } from 'lucide-react';

interface InpatientInfoCardProps {
  lastUpdated: string;
}

export function InpatientInfoCard({ lastUpdated }: InpatientInfoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <Activity className='h-5 w-5' />
          住院服務數據
        </CardTitle>
        <CardDescription>
          香港醫院管理局各醫院病床使用情況
          {lastUpdated && (
            <span className='block text-xs mt-1'>
              最後更新：{lastUpdated.slice(0, 4)} - {lastUpdated.slice(0, 2)}
              {lastUpdated.slice(5, 7)}
            </span>
          )}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
