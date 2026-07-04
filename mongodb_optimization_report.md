# MongoDB Query Optimization Report

## 1. Why Indexes Improve Performance

By default a collection has no indexes except the one on `_id`. When a query filters on non-indexed fields, MongoDB has
to read every document in the collection and test the filter against each one. This is a `COLLSCAN` and its cost grows
linearly with the size of the collection.

An index is a separate, sorted B-tree structure that stores the values of the indexed field(s) together with pointers
to the matching documents. Because the index is ordered, MongoDB can jump straight to the relevant range instead of
scanning everything - the same way a book index lets you find a topic without
reading every page. This turns a full scan into a targeted lookup (`IXSCAN`) and
dramatically reduces the number of documents examined.

## 2. COLLSCAN vs IXSCAN

| | **COLLSCAN** (Collection Scan) | **IXSCAN** (Index Scan) |
|---|---|---|
| What it does | Reads every document in the collection | Traverses the sorted index B-tree |
| Documents examined | All documents in the collection | Only documents matching the index range |
| Keys examined | 0 (no index used) | Number of matching index entries |
| Cost | Grows linearly with collection size | Grows with the size of the result set |
| When it happens | No usable index for the query | A suitable index exists |

In the executed plans, the query **before** indexing used a single `COLLSCAN`
stage. **After** creating the compound index, the winning plan became
`IXSCAN` feeding a `FETCH` stage - the index is scanned to find the matching
entries, then `FETCH` retrieves the full documents by their pointers.

---

## 3. Documents Examined - Before vs After

Both plans were captured with `.explain("executionStats")` on the same query.

| Metric | Before index | After index |
|---|---:|---:|
| Winning plan stage | `COLLSCAN` | `IXSCAN` → `FETCH` |
| `nReturned` (documents returned) | 4 | 4 |
| `totalDocsExamined` | **34** | **4** |
| `totalKeysExamined` | 0 | 4 |
| `executionTimeMillis` | 0 | 0 |

1. How many documents were scanned? - 34 (`totalDocsExamined`), i.e. the entire collection, to return only 4 matching documents.
2. Was a collection scan performed? - Yes. `COLLSCAN`.
3. What was the execution time? - 0 ms

---

## 4. Did Execution Time Improve?

The reported `executionTimeMillis` was 0 ms both before and after. This is expected: the collection holds only 34 documents,
so even a full scan completes faster than the millisecond-resolution timer can measure. Wall-clock time is therefore not
a meaningful signal at this scale.

The reliable indicator of the optimization is `totalDocsExamined`, which dropped from 34 to 4. Before the index, MongoDB 
read 34 documents to return 4. After the index, it read exactly 4 documents to return 4 (no wasted reads).

The improvement in documents examined is what actually matters, because it is the work that scales. On a collection of
1,000,000 books the `COLLSCAN` would examine all 1,000,000 documents, while the `IXSCAN` would still examine only the handful
that match - at which point the difference becomes seconds versus milliseconds.
