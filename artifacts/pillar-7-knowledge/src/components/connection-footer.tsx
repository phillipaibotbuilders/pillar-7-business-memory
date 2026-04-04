export function ConnectionFooter() {
  return (
    <div className="mt-16 pt-8 border-t border-border/40 text-xs text-muted-foreground space-y-2 pb-8">
      <p className="font-medium text-foreground">This shows process and training. It does not control live work.</p>
      <ul className="space-y-1">
        <li>If work needs updating → go to Work Control</li>
        <li>If internal admin is required → go to Business Admin</li>
        <li>If pricing logic needs capturing → go to Pricing & Profit Control</li>
      </ul>
    </div>
  );
}
