import requests
import json
from typing import Optional, Dict, Any
from backend.config import settings

class LLMService:
    def __init__(self):
        self.deepseek_key = settings.DEEPSEEK_API_KEY
        self.deepseek_url = settings.DEEPSEEK_BASE_URL.rstrip('/')
        self.gemini_key = settings.GEMINI_API_KEY

    def call_deepseek(self, prompt: str, system_prompt: str = "You are a senior AI Marketing Creative Director.", model: str = "deepseek-chat") -> Optional[str]:
        """Call DeepSeek API using OpenAI-compatible HTTP interface."""
        if not self.deepseek_key:
            return None

        url = f"{self.deepseek_url}/chat/completions"
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {self.deepseek_key}"
        }
        payload = {
            "model": model,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.7,
            "max_tokens": 2048
        }

        try:
            response = requests.post(url, headers=headers, json=payload, timeout=30)
            if response.status_code == 200:
                res_data = response.json()
                return res_data["choices"][0]["message"]["content"]
            else:
                print(f"[DeepSeek API Error]: Status {response.status_code} - {response.text}")
                return None
        except Exception as e:
            print(f"[DeepSeek Connection Error]: {e}")
            return None

    def call_gemini(self, prompt: str, system_prompt: str = "You are a senior AI Marketing Creative Director.", model: str = "gemini-1.5-pro") -> Optional[str]:
        """Call Gemini REST API directly."""
        if not self.gemini_key:
            return None

        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={self.gemini_key}"
        headers = {"Content-Type": "application/json"}
        payload = {
            "contents": [
                {
                    "parts": [
                        {"text": f"System: {system_prompt}\n\nUser: {prompt}"}
                    ]
                }
            ],
            "generationConfig": {
                "temperature": 0.7,
                "maxOutputTokens": 2048
            }
        }

        try:
            response = requests.post(url, headers=headers, json=payload, timeout=30)
            if response.status_code == 200:
                res_data = response.json()
                candidates = res_data.get("candidates", [])
                if candidates:
                    parts = candidates[0].get("content", {}).get("parts", [])
                    if parts:
                        return parts[0].get("text", "")
            else:
                print(f"[Gemini API Error]: Status {response.status_code} - {response.text}")
                return None
        except Exception as e:
            print(f"[Gemini Connection Error]: {e}")
            return None

    def generate(self, prompt: str, system_prompt: str = "You are a senior AI Marketing Creative Director.", provider_preference: str = "auto") -> Optional[str]:
        """
        Unified LLM Dispatcher:
        1. Checks DeepSeek API key
        2. Checks Gemini API key
        3. Returns generated response or None (allowing agent domain fallback)
        """
        if provider_preference == "deepseek" or (provider_preference == "auto" and self.deepseek_key):
            result = self.call_deepseek(prompt, system_prompt)
            if result:
                return result

        if provider_preference == "gemini" or (provider_preference == "auto" and self.gemini_key):
            result = self.call_gemini(prompt, system_prompt)
            if result:
                return result

        return None

llm_service = LLMService()
