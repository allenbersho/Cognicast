from abc import ABC, abstractmethod
from typing import Any, List, Dict

class BaseScraper(ABC):
    @abstractmethod
    def search(self, query: str) -> List[Dict[str, Any]]:
        pass
