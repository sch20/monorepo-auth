# backend/app/rate_limit.py
from collections import defaultdict, deque
from time import time
from typing import Deque, DefaultDict

WINDOW = 60.0  # seconds


class Limiter:
    def __init__(self, limit: int):
        self.limit = limit
        self._store: DefaultDict[str, Deque[float]] = defaultdict(deque)

    def allow(self, key: str) -> bool:
        now = time()
        dq = self._store[key]
        # drop timestamps older than the window
        while dq and now - dq[0] > WINDOW:
            dq.popleft()
        if len(dq) >= self.limit:
            return False
        dq.append(now)
        return True
