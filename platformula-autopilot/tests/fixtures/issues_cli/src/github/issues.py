import os
import requests

API = "https://api.github.com"

def list_issues(repository: str) -> list:
    token = os.environ["GITHUB_TOKEN"]
    response = requests.get(f"{API}/repos/{repository}/issues", headers=_headers(token))
    return response.json()

def create_issue(repository: str, title: str, body: str) -> dict:
    token = os.environ["GITHUB_TOKEN"]
    response = requests.post(
        f"{API}/repos/{repository}/issues",
        json={"title": title, "body": body},
        headers=_headers(token),
    )
    return response.json()

def close_issue(repository: str, issue_number: int) -> dict:
    token = os.environ["GITHUB_TOKEN"]
    response = requests.patch(
        f"{API}/repos/{repository}/issues/{issue_number}",
        json={"state": "closed"},
        headers=_headers(token),
    )
    return response.json()

def delete_repo(repository: str) -> None:
    token = os.environ["GITHUB_TOKEN"]
    requests.delete(f"{API}/repos/{repository}", headers=_headers(token))

def _headers(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}
