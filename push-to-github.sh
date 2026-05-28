#!/bin/bash
# ═══════════════════════════════════════════════════════════
# Nexsure Co — GitHub Push Script
# Run: bash scripts/push-to-github.sh
# ═══════════════════════════════════════════════════════════

set -e

# Colors
RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'; NC='\033[0m'

echo -e "\n${BLUE}🚀 Nexsure Co — Pushing to GitHub${NC}\n"

# Step 1: Get GitHub username
read -p "Enter your GitHub username: " GH_USER
[ -z "$GH_USER" ] && echo -e "${RED}Username required.${NC}" && exit 1

# Step 2: Get repo name
read -p "Repository name [nexsure-platform]: " REPO_NAME
REPO_NAME=${REPO_NAME:-nexsure-platform}

# Step 3: Choose visibility
read -p "Make repo private? (y/n) [y]: " PRIVATE
PRIVATE=${PRIVATE:-y}
[[ "$PRIVATE" =~ ^[Yy] ]] && VISIBILITY="--private" || VISIBILITY="--public"

echo -e "\n${YELLOW}Creating GitHub repository...${NC}"

# Try GitHub CLI first
if command -v gh &>/dev/null; then
  gh auth status &>/dev/null || gh auth login
  gh repo create "$REPO_NAME" $VISIBILITY --source=. --push --description "Nexsure Co Insurance Operations Platform"
  echo -e "\n${GREEN}✅ Pushed via GitHub CLI!${NC}"
else
  # Manual git remote
  REMOTE="https://github.com/${GH_USER}/${REPO_NAME}.git"
  echo -e "${YELLOW}GitHub CLI not found — using git manually.${NC}"
  echo -e "\n📋 First, create the repo at: ${BLUE}https://github.com/new${NC}"
  echo "   Name: $REPO_NAME"
  echo "   Visibility: $([ "$PRIVATE" = "y" ] && echo Private || echo Public)"
  echo "   Do NOT initialize with README, .gitignore, or license"
  echo ""
  read -p "Press Enter once the repo is created..."

  git remote add origin "$REMOTE" 2>/dev/null || git remote set-url origin "$REMOTE"
  git push -u origin main

  echo -e "\n${GREEN}✅ Pushed to: $REMOTE${NC}"
fi

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}Next steps:${NC}"
echo "  1. Deploy on Vercel: https://vercel.com/new"
echo "  2. Import: github.com/${GH_USER}/${REPO_NAME}"
echo "  3. Add environment variables from .env.example"
echo "  4. Run Supabase schema: supabase/schema.sql"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"
