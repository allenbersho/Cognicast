import arxiv
from typing import List, Dict, Any
from core.research.base_scraper import BaseScraper

class ArxivScraper(BaseScraper):
    def search(self, query: str) -> List[Dict[str, Any]]: # Fixed signature to match base class
        results = []
        try:
            client = arxiv.Client()
            search = arxiv.Search(
                query=query,
                max_results=3,
                sort_by=arxiv.SortCriterion.Relevance
            )
            for result in client.results(search):
                results.append({
                    "title": result.title,
                    "summary": result.summary,
                    "url": result.entry_id
                })
        except Exception as e:
            print(f"Error in ArxivScraper: {e}")
        return results
