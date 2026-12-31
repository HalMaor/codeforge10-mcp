"""Failing-then-passing regression suite for the fictional Two-CSV Order Reconciliation sample."""
from __future__ import annotations

from pathlib import Path
import unittest

import reconcile

HERE = Path(__file__).resolve().parent


class OrderReconciliationSampleTests(unittest.TestCase):
    def test_preserves_leading_zero_string_order_ids(self) -> None:
        res = reconcile.reconcile_files(HERE)
        by_id = {row["order_id"]: row for row in res["orders"]}
        self.assertEqual(res["order_count"], 4, "Expected 4 distinct string order IDs ('0012' != '12')")
        self.assertIn("0012", by_id)
        self.assertIn("12", by_id)
        self.assertEqual(by_id["0012"]["net_cents"], 3500)
        self.assertEqual(by_id["12"]["net_cents"], 2200)

    def test_catches_duplicate_refund_once(self) -> None:
        res = reconcile.reconcile_files(HERE)
        self.assertEqual(res["duplicate_refund_ids"], ["RF-9002"])
        self.assertEqual(res["duplicate_refund_cents"], 1500)
        self.assertEqual(res["valid_refund_cents"], 2700)

    def test_exact_corrected_net_total_cents(self) -> None:
        res = reconcile.reconcile_files(HERE)
        self.assertEqual(res["gross_cents"], 16900)
        self.assertEqual(res["net_cents"], 14200)


if __name__ == "__main__":
    unittest.main()
