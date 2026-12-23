# Everyday commands for the website. Run `make` to list them.

NPM  ?= npm
PORT ?= 5173

.DEFAULT_GOAL := help
.PHONY: help install dev build check preview clean reset audit outdated upgrade post deploy

help: ## Show this list of commands
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z_-]+:.*## / {printf "  \033[36m%-10s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# node_modules is (re)installed whenever the lockfile changes.
node_modules: package.json package-lock.json
	$(NPM) ci
	@touch node_modules

install: node_modules ## Install dependencies exactly as pinned in the lockfile

dev: node_modules ## Start the local dev server with hot reload (PORT=5173)
	$(NPM) run dev -- --port $(PORT) --open

build: node_modules ## Type-check and build the production site into dist/
	$(NPM) run build

check: node_modules ## Type-check only (fast; catches mistakes in the JSON content)
	npx tsc --noEmit

preview: build ## Build, then serve the production site locally
	$(NPM) run preview -- --open

clean: ## Remove the build output
	rm -rf dist

reset: clean ## Remove build output and dependencies, then reinstall
	rm -rf node_modules
	$(MAKE) install

audit: node_modules ## List known security vulnerabilities in dependencies
	$(NPM) audit

outdated: node_modules ## List packages that have newer versions
	@$(NPM) outdated || true

# Safe routine upgrade: patch/minor versions within the ranges in package.json
# plus non-breaking security fixes, then a full build. Major versions are never
# taken (they can break the site); if any step fails, the upgrade is undone.
upgrade: node_modules ## Apply security patches and safe updates, verify the build, roll back on failure
	@cp package.json package.json.bak
	@cp package-lock.json package-lock.json.bak
	@if echo "==> Updating within allowed version ranges" && $(NPM) update \
	  && echo "==> Applying non-breaking security fixes" && { $(NPM) audit fix || true; } \
	  && echo "==> Verifying the build" && $(NPM) run build; then \
	  rm -f package.json.bak package-lock.json.bak; \
	else \
	  echo "!! Upgrade failed: restoring the previous package.json and lockfile"; \
	  mv package.json.bak package.json; mv package-lock.json.bak package-lock.json; \
	  $(NPM) ci; exit 1; \
	fi
	@echo "==> Changed:"; git --no-pager diff --stat -- package.json package-lock.json
	@echo "==> Remaining vulnerabilities:"; $(NPM) audit || true
	@echo "==> Major updates to review by hand:"; $(NPM) outdated || true

# Usage: make post TITLE="My post" URL="https://medium.com/..." [DATE="Dec 2026"]
post: ## Add a blog post at the top of blog.json (TITLE=, URL=, optional DATE=)
	@test -n "$(TITLE)" -a -n "$(URL)" || { echo 'Usage: make post TITLE="..." URL="..." [DATE="Mon YYYY"]'; exit 1; }
	@TITLE="$(TITLE)" URL="$(URL)" DATE="$(DATE)" node -e '\
	  const fs = require("fs"); const f = "src/content/blog.json"; \
	  const posts = JSON.parse(fs.readFileSync(f, "utf8")); \
	  const { TITLE: title, URL: url } = process.env; \
	  if (posts.some(p => p.url === url)) { console.error("Already in blog.json: " + url); process.exit(1); } \
	  const date = process.env.DATE || new Date().toLocaleString("en-US", { month: "short", year: "numeric" }); \
	  posts.unshift({ title, date, url }); \
	  fs.writeFileSync(f, JSON.stringify(posts, null, 2) + "\n"); \
	  console.log("Added: " + title + " (" + date + ")");'

deploy: ## Build, then push master to GitHub (the Pages workflow publishes it)
	@test "$$(git rev-parse --abbrev-ref HEAD)" = master || { echo "Switch to master first."; exit 1; }
	@test -z "$$(git status --porcelain)" || { echo "Commit or stash your changes first:"; git status --short; exit 1; }
	$(MAKE) build
	git push origin master
