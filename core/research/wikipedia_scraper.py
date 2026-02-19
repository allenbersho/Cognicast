import wikipedia
from typing import List, Dict, Any
from core.research.base_scraper import BaseScraper

class WikipediaScraper(BaseScraper):
    def search(self, query: str) -> List[Dict[str, Any]]:
        results = []
        try:
            search_results = wikipedia.search(query)
            for title in search_results[:3]:  # Limit to top 3
                try:
                    page = wikipedia.page(title)
                    results.append({
                        "title": page.title,
                        "summary": page.summary,
                        "url": page.url
                    })
                except wikipedia.exceptions.DisambiguationError as e:
                    continue
                except wikipedia.exceptions.PageError:
                    continue
        except Exception as e:
            print(f"Error in WikipediaScraper: {e}")
        return results
