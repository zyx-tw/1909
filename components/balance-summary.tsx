import { Stat, StatList } from "@/components/ui/stat"
import type { Debt } from "@/lib/types"

// Page layer: one row per debt, separated by hairlines, no card around them.
export function BalanceSummary({ debts }: { debts: Debt[] }) {
  if (debts.length === 0) {
    return <p className="text-muted-foreground">目前沒有未核銷的欠款</p>
  }

  return (
    <StatList>
      {debts.map((debt, i) => (
        <Stat
          key={i}
          // Hairlines above the first row and below the last, as before.
          className="first:border-t last:border-b"
          label={
            <span>
              <span className="font-medium">{debt.from}</span>
              {" 欠 "}
              <span className="font-medium">{debt.to}</span>
            </span>
          }
          value={
            <span className="font-medium">
              ${debt.amount.toLocaleString()}
            </span>
          }
        />
      ))}
    </StatList>
  )
}
