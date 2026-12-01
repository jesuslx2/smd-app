"""The data the application works with."""

from dataclasses import dataclass
from datetime import date
from decimal import Decimal


@dataclass(frozen=True)
class Transaction:
    """One movement of money. The id is None until stored in the database."""

    date: date
    account: str
    description: str
    category: str
    amount: Decimal
    id: int | None = None
