interface AvailabilityBadgeProps {
  available: number;
  total: number;
}

// Shows how many copies can be borrowed. Used on the book cards and the
// details page. The words carry the meaning, not only the colour.
function AvailabilityBadge({ available, total }: AvailabilityBadgeProps) {
  const isAvailable = available > 0;

  return (
    <p className={isAvailable ? 'badge badge-ok' : 'badge badge-none'}>
      {isAvailable
        ? `${available} of ${total} available`
        : 'All copies on loan'}
    </p>
  );
}

export default AvailabilityBadge;
