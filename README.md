# Bulk GitHub Repository Migration Script

A simple, secure Node.js script to bulk-transfer multiple repositories from one GitHub account or organization to another using the official GitHub REST API (`@octokit/rest`).

## 🚀 What This Does
Instead of manually transferring repositories one by one through the GitHub settings UI, this script automates the process. You give it a list of repo names, the current owner, and the destination organization, and it handles the transfer securely in seconds.

## 🛠️ Prerequisites
* **Node.js** installed on your machine.
* A **GitHub Personal Access Token (PAT)** with `repo` and `admin:org` permissions.

## ⚙️ Setup & Installation

1. **Install Dependencies**
   Run this in your terminal to install the required packages:
```bash
   npm install @octokit/rest dotenv
   ```

2. **Set Up Your Secret Token**
   Create a file named exactly `.env` in the root folder of this project. Add your GitHub token to it like this:
```env
   GITHUB_TOKEN=ghp_your_actual_token_here
   ```
   > **Security Warning:** Never commit your `.env` file to GitHub. It is safely ignored by the `.gitignore` file to prevent leaking your access token.

3. **Configure the Script**
   Open `migrate.js` and update the following variables to match your migration plan:
   * `reposToMove`: The list of repository names you want to transfer.
   * `currentOwner`: The current GitHub username or organization (e.g., `GaprioLabs`).
   * `newOrgName`: The exact name of the destination organization (e.g., `gaprio-labs`).

## 🏃‍♂️ How to Run

Once your token is in the `.env` file and your script is configured, just run this command in your terminal:

```bash
node migrate.js
```

The script will log its progress, letting you know exactly which repositories transferred successfully and if any failed along the way.