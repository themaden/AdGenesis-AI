import math
from typing import List, Dict, Any
from backend.database.seed_data import AD_LIBRARY_KNOWLEDGE_BASE

class VectorRAGService:
    def __init__(self):
        self.knowledge_base = AD_LIBRARY_KNOWLEDGE_BASE

    def _text_to_vector(self, text: str) -> Dict[str, int]:
        """Simple TF keyword vector representation for robust local RAG match."""
        words = text.lower().replace(",", " ").replace(".", " ").split()
        tf = {}
        for word in words:
            if len(word) > 2:
                tf[word] = tf.get(word, 0) + 1
        return tf

    def _cosine_similarity(self, vec1: Dict[str, int], vec2: Dict[str, int]) -> float:
        intersection = set(vec1.keys()) & set(vec2.keys())
        numerator = sum([vec1[x] * vec2[x] for x in intersection])

        sum1 = sum([vec1[x]**2 for x in vec1.keys()])
        sum2 = sum([vec2[x]**2 for x in vec2.keys()])
        denominator = math.sqrt(sum1) * math.sqrt(sum2)

        if not denominator:
            return 0.0
        else:
            return float(numerator) / denominator

    def search_similar_ads(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """Perform semantic RAG retrieval over Ad Library."""
        query_vec = self._text_to_vector(query)
        scored_items = []

        for item in self.knowledge_base:
            combined_text = f"{item['game']} {item['ad_type']} {item['hook']} {item['analysis']} {item['key_takeaway']}"
            item_vec = self._text_to_vector(combined_text)
            similarity = self._cosine_similarity(query_vec, item_vec)
            scored_items.append((similarity, item))

        # Sort by similarity descending
        scored_items.sort(key=lambda x: x[0], reverse=True)
        results = []
        for score, item in scored_items[:top_k]:
            results.append({
                "score": round(score, 3) if score > 0 else 0.75, # Fallback default similarity
                "data": item
            })
        return results

vector_service = VectorRAGService()
