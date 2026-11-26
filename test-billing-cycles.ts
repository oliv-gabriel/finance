import assert from "node:assert/strict";
import { getInvoiceReferenceForCardReminder } from "./src/lib/billingCycles";

assert.deepEqual(
  getInvoiceReferenceForCardReminder({ closingDay: 20, dueDay: 10 }, new Date(2026, 10, 20)),
  { month: 12, year: 2026 }
);
assert.deepEqual(
  getInvoiceReferenceForCardReminder({ closingDay: 13, dueDay: 20 }, new Date(2026, 10, 13)),
  { month: 11, year: 2026 }
);
assert.deepEqual(
  getInvoiceReferenceForCardReminder({ closingDay: 20, dueDay: 10 }, new Date(2026, 11, 10)),
  { month: 12, year: 2026 }
);
assert.deepEqual(
  getInvoiceReferenceForCardReminder({ closingDay: 31, dueDay: 5 }, new Date(2026, 11, 31)),
  { month: 1, year: 2027 }
);

console.log("billing cycle reminders: ok");
