"""Inherited fictional order reconciliation prototype (contains two silent accounting bugs).

Bug 1: Coerces `order_id` with `int(...)`, colliding leading-zero `"0012"` with `"12"`.
Bug 2: Sums every refund row without deduplicating `refund_id` (`RF-9002` subtracted twice).
"""
from __future__ import annotations

import csv
from pathlib import Path


def reconcile_files(base_dir: Path | None = None) -> dict:
    root = Path(base_dir) if base_dir is not None else Path(__file__).resolve().parent
    orders_by_id: dict[str, dict] = {}
    with (root / "orders.csv").open(encoding="utf-8", newline="") as fh:
        for row in csv.DictReader(fh):
            if (row.get("status") or "").strip().lower() != "fulfilled":
                continue
            oid = str(int(row["order_id"]))
            gross = int(row["subtotal_cents"]) + int(row["shipping_cents"])
            orders_by_id[oid] = {
                "order_id": oid,
                "customer_code": row["customer_code"].strip(),
                "gross_cents": gross,
                "refund_cents": 0,
                "net_cents": gross,
            }

    duplicate_refund_ids: list[str] = []
    valid_refund_cents = 0
    duplicate_refund_cents = 0
    with (root / "refunds.csv").open(encoding="utf-8", newline="") as fh:
        for r in csv.DictReader(fh):
            oid = str(int(r["order_id"]))
            amt = int(r["refund_cents"])
            valid_refund_cents += amt
            if oid in orders_by_id:
                orders_by_id[oid]["refund_cents"] += amt
                orders_by_id[oid]["net_cents"] -= amt

    gross_total = sum(item["gross_cents"] for item in orders_by_id.values())
    return {
        "order_count": len(orders_by_id),
        "orders": list(orders_by_id.values()),
        "gross_cents": gross_total,
        "valid_refund_cents": valid_refund_cents,
        "duplicate_refund_ids": duplicate_refund_ids,
        "duplicate_refund_cents": duplicate_refund_cents,
        "net_cents": gross_total - valid_refund_cents,
    }
