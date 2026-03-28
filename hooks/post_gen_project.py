import os
import shutil
import subprocess
import sys

PROJECT_DIR = os.path.realpath(os.path.curdir)


def remove(path):
    full = os.path.join(PROJECT_DIR, path)
    if os.path.isfile(full):
        os.remove(full)
    elif os.path.isdir(full):
        shutil.rmtree(full)


def run(cmd):
    print(f"Running: {cmd}")
    print(f"Working directory: {PROJECT_DIR}")
    result = subprocess.run(cmd, shell=True, cwd=PROJECT_DIR)
    if result.returncode != 0:
        print(f"Command failed: {cmd}")
        print(f"Error output: {result.stderr}")
        sys.exit(1)


# Remove conditional directories/files
if "{{ cookiecutter.use_github_actions }}" != "yes":
    remove(".github")

if "{{ cookiecutter.use_husky }}" != "yes":
    remove(".husky")

if "{{ cookiecutter.use_prettier }}" != "yes":
    remove(".prettierrc")
    remove(".prettierignore")

# npm install
print("\n📦 Installing dependencies...")
run("npm install")

# Playwright browsers
print("\n🎭 Installing Playwright browsers...")
run("npx playwright install --with-deps chromium")

# Husky setup
if "{{ cookiecutter.use_husky }}" == "yes":
    print("\n🐺 Setting up Husky...")
    pre_commit = os.path.join(PROJECT_DIR, ".husky", "pre-commit")
    if os.path.exists(pre_commit):
        os.chmod(pre_commit, 0o755)

print("\n✅ Project ready!")
print(f"\n  cd {{ cookiecutter.project_slug }}")
print(f"  npm start")
