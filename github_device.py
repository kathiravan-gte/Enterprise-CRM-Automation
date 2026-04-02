import requests
import time
import subprocess
import os

# GitHub OAuth Device Flow Constants
CLIENT_ID = "040292723a1a6b093375"  # Standard GitHub CLI Client ID
DEVICE_CODE_URL = "https://github.com/login/device/code"
TOKEN_URL = "https://github.com/login/oauth/access_token"

def authenticate_github():
    print("Initiating GitHub Device Authorization Flow...")
    
    # 1. Request Device Code
    response = requests.post(
        DEVICE_CODE_URL,
        data={"client_id": CLIENT_ID, "scope": "repo"},
        headers={"Accept": "application/json"}
    )
    
    if response.status_code != 200:
        print("Error: Could not retrieve device code.")
        return None

    data = response.json()
    device_code = data["device_code"]
    user_code = data["user_code"]
    verification_uri = data["verification_uri"]
    interval = data["interval"]

    print(f"\n1. Go to: {verification_uri}")
    print(f"2. Enter the code: {user_code}")
    print("\nWaiting for authorization...")

    # 2. Poll for Access Token
    while True:
        time.sleep(interval)
        token_response = requests.post(
            TOKEN_URL,
            data={
                "client_id": CLIENT_ID,
                "device_code": device_code,
                "grant_type": "urn:ietf:params:oauth:grant-type:device_code"
            },
            headers={"Accept": "application/json"}
        )
        
        token_data = token_response.json()
        
        if "access_token" in token_data:
            print("\nSuccessfully authenticated!")
            return token_data["access_token"]
        
        if "error" in token_data:
            error = token_data["error"]
            if error == "authorization_pending":
                continue
            elif error == "slow_down":
                interval += 5
            else:
                print(f"\nAuthentication failed: {error}")
                return None

def push_to_github(token):
    repo_url = input("\nEnter your GitHub Repository URL (e.g., https://github.com/user/repo.git): ").strip()
    
    if not repo_url.endswith(".git"):
        repo_url += ".git"
    
    # Clean up the URL to inject the token
    auth_url = repo_url.replace("https://", f"https://{token}@")
    
    try:
        print("\nAdding files and committing...")
        subprocess.run(["git", "init"], check=True)
        subprocess.run(["git", "add", "."], check=True)
        subprocess.run(["git", "commit", "-m", "Initial commit of Enterprise CRM System"], check=True)
        
        print("\nPushing to GitHub...")
        subprocess.run(["git", "remote", "remove", "origin"], stderr=subprocess.DEVNULL)
        subprocess.run(["git", "remote", "add", "origin", auth_url], check=True)
        subprocess.run(["git", "branch", "-M", "main"], check=True)
        subprocess.run(["git", "push", "-u", "origin", "main"], check=True)
        
        print("\nDone! Project successfully pushed.")
    except Exception as e:
        print(f"\nError during push: {e}")

if __name__ == "__main__":
    token = authenticate_github()
    if token:
        push_to_github(token)
