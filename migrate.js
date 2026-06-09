// Load environment variables from the .env file
require('dotenv').config();
const { Octokit } = require("@octokit/rest");

// Make sure the token actually exists before trying to run
if (!process.env.GITHUB_TOKEN) {
  console.error("❌ ERROR: GITHUB_TOKEN is missing in the .env file.");
  process.exit(1);
}

// 1. Initialize Octokit using the secure environment variable
const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN 
});

// 2. The repos currently sitting in your user profile
const reposToMove = [
  'blogs-web',
  'blogs-api',
  'gaprio-api',
  'hello-gaprio',
  'gaprio-web',
  'Gaprio-AI'
];

const currentOwner = 'GaprioLabs'; 
const newOrgName = 'gaprio-labs';

async function transferRepositories() {
  console.log(`Starting migration of ${reposToMove.length} repositories to ${newOrgName}...\n`);

  for (const repo of reposToMove) {
    try {
      console.log(`Moving ${repo}...`);
      await octokit.rest.repos.transfer({
        owner: currentOwner,
        repo: repo,
        new_owner: newOrgName
      });
      console.log(`✅ Successfully transferred: ${repo}\n`);
    } catch (error) {
      console.error(`❌ Failed to move ${repo}. Error: ${error.message}\n`);
    }
  }
  
  console.log('Migration complete, man! Check your new GitHub Organization.');
}

transferRepositories();