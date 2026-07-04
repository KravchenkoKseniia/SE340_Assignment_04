## Data Structures Used in This Assignment

### 1. Strings
The simplest type — one key holds one value (text or number).
- **Commands:** `SET`, `GET`, `MGET`, `INCR`
- **Use cases:** caching a single value, page-view counters (`INCR`), feature flags,
  storing a serialized JSON blob.

### 2. Hashes
A single key holding multiple field-value pairs — like one object/record.
- **Commands:** `HSET`, `HGET`, `HGETALL`, `HMGET`
- **Use cases:** storing an object (product, user profile) without serializing the
  whole thing; you can read/update one field without touching the rest.

### 3. Lists
An ordered collection (linked list) — allows duplicates, keeps insertion order.
- **Commands:** `RPUSH`, `LPUSH`, `LRANGE`, `LLEN`, `LPOP`
- **Use cases:** activity feeds, recent orders/events, and **message queues**
  (push on one end with `RPUSH`, pop from the other with `LPOP`).

### 4. Sets
An unordered collection of **unique** values (no duplicates).
- **Commands:** `SADD`, `SMEMBERS`, `SISMEMBER`, `SCARD`, `SINTER`
- **Use cases:** tags, unique visitor tracking, "is this user in group X?" checks,
  and set math (intersection/union) for things like common friends.

### 5. Sorted Sets
Like a Set, but every member has a numeric **score** and stays sorted by it.
- **Commands:** `ZADD`, `ZREVRANGE`, `ZSCORE`, `ZRANK`, `ZREVRANK`
- **Use cases:** **leaderboards**, priority queues, rate limiting, top-N rankings,
  time-ordered data (using a timestamp as the score).

---

## TTL and Expiration

Any key can be given a **Time-To-Live** so Redis deletes it automatically.
- **Commands:** `EXPIRE key seconds`, `SET key value EX seconds`, `TTL key`
- `TTL` returns the seconds left, `-1` if the key has no expiry, `-2` if it is gone.
- **Use cases:** cache entries that must refresh, session tokens, OTP/verification
  codes, temporary locks, rate-limit windows.

---

## Why Caching with Redis Improves Performance

1. **RAM vs disk.** A cache hit is served from memory in microseconds; a database
   query reads from disk and can take milliseconds — often a 10-100x difference.
2. **Less database load.** Repeated requests for the same data are answered by
   Redis, so the primary database handles far fewer queries and scales further.
3. **Higher throughput.** Redis handles tens of thousands of operations per second
   per node, absorbing traffic spikes an app server couldn't push to the DB alone.
4. **Controlled freshness.** A TTL (e.g. 120s) means cached data is automatically
   re-fetched periodically, balancing speed against staleness.

**Common real-world uses:** session storage, API-response caching, rate limiting,
real-time leaderboards, pub/sub messaging, and job queues.
