from __future__ import annotations

import threading
import time
from collections import defaultdict, deque
from functools import wraps
from typing import Callable

from flask import current_app, jsonify, request


_rate_limit_store: dict[str, deque[float]] = defaultdict(deque)
_rate_limit_lock = threading.Lock()


def rate_limit(key_prefix: str) -> Callable:
    def decorator(func: Callable) -> Callable:
        @wraps(func)
        def wrapped(*args, **kwargs):  # type: ignore[no-untyped-def]
            config = current_app.config["APP_CONFIG"]
            limit = config.rate_limit_requests
            window = config.rate_limit_window_seconds

            client_ip = request.headers.get("X-Forwarded-For", request.remote_addr or "unknown")
            key = f"{key_prefix}:{client_ip}"
            now = time.time()

            with _rate_limit_lock:
                timestamps = _rate_limit_store[key]
                while timestamps and now - timestamps[0] > window:
                    timestamps.popleft()

                if len(timestamps) >= limit:
                    return (
                        jsonify(
                            {
                                "success": False,
                                "error": "Rate limit exceeded. Try again later.",
                            }
                        ),
                        429,
                    )

                timestamps.append(now)

            return func(*args, **kwargs)

        return wrapped

    return decorator
