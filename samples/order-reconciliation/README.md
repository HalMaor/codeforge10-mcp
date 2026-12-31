# Fictional Two-CSV Order Reconciliation Sample (`CodeForge 10`)

> **Note: These tests fail until the fix is applied.** `reconcile.py` is an intentionally buggy inherited prototype (`int(order_id)` collides `"0012"` with `"12"`, and duplicate refund `RF-9002` is subtracted twice).

## Verify the Failing Baseline (`$0.00` Local Check)

```sh
python3 -m unittest discover -s samples/order-reconciliation -p "test_*.py" -v
```

Expected baseline failure: `3` orders instead of `4` (`"0012"` overwritten by `"12"`) and wrong net total (`$92.00` / `9200` cents).

## Expected Verified Result After Fix

- **Distinct string order IDs (`4`):** `"0012"` (`$35.00` net), `"12"` (`$22.00` net), `"0048"` (`$50.00` net), `"0105"` (`$35.00` net)
- **Gross fulfilled total:** `$169.00` (`16900` cents)
- **Duplicate refund caught & excluded once:** `RF-9002` (`$15.00` / `1500` cents)
- **Valid unique refunds:** `$27.00` (`2700` cents)
- **Corrected net total:** **`$142.00` (`14200` cents)** — `3/3` unit tests in `test_reconcile.py` pass (`4/4` with HTML preview in Studio).
