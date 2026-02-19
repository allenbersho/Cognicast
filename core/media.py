import os
import requests
from urllib.parse import quote
from typing import List

class MediaFetcher:
    def fetch_images(self, queries: List[str]) -> List[str]:
        images = []
        unsplash_key = os.getenv("UNSPLASH_ACCESS_KEY")
        
        for query in queries:
            # URL-encode the query so spaces/special chars don't break the URL
            encoded_query = quote(query, safe="")
            images.append(f"https://picsum.photos/seed/{encoded_query}/1280/720")
            
        return images
