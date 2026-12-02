import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

/**
 * Muted empty-state message for chart recipes with no items.
 * Vertical padding gives the lone line room; horizontal inset stays with the
 * parent panel. Empty `message` renders nothing (settled failure chrome lives
 * on section headers).
 */
export function ChartEmptyState({ message }: { message: string }) {
  if (!message) {
    return null;
  }
  return (
    <TypeText as="p" step="body" emphasis="muted" className="py-6">
      {message}
    </TypeText>
  );
}
