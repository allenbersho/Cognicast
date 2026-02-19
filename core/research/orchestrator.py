from typing import List, Dict, Any
from .wikipedia_scraper import WikipediaScraper
from .arxiv_scraper import ArxivScraper
from .duckduckgo_scraper import DuckDuckGoScraper

class ResearchOrchestrator:
    def __init__(self):
        self.scrapers = [
            WikipediaScraper(),
            ArxivScraper(),
            DuckDuckGoScraper()
        ]

    def research(self, topic: str) -> List[Dict[str, Any]]:
        aggregated_results = []
        for scraper in self.scrapers:
            results = scraper.search(topic)
            aggregated_results.extend(results)
        return aggregated_results
