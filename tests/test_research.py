import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

import pytest
from core.research.orchestrator import ResearchOrchestrator

def test_research_orchestrator():
    orchestrator = ResearchOrchestrator()
    results = orchestrator.research("Test Topic")
    assert isinstance(results, list)
    # Since network calls might fail or return nothing in test env without API keys, we just check data type
    print("Test passed!")

if __name__ == "__main__":
    try:
        test_research_orchestrator()
    except Exception as e:
        print(f"Test failed with error: {e}")
        import traceback
        traceback.print_exc()
