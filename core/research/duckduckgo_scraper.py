from langchain_community.tools import DuckDuckGoSearchRun
from typing import List, Dict, Any
from core.research.base_scraper import BaseScraper

class DuckDuckGoScraper(BaseScraper):
    def search(self, query: str) -> List[Dict[str, Any]]:
        results = []
        try:
            search = DuckDuckGoSearchRun()
            result_text = search.run(query)
            results.append({
                "title": "DuckDuckGo Search Result",
                "summary": result_text,
                "url": "https://duckduckgo.com"
            })
        except Exception as e:
            print(f"Error in DuckDuckGoScraper: {e}")
        return results
