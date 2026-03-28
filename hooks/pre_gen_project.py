import re
import sys


def validate_project_slug():
    slug = "{{ cookiecutter.project_slug }}"
    pattern = r"^[a-z][a-z0-9-]*$"
    if not re.match(pattern, slug):
        print(
            f"ERROR: project_slug '{slug}' is invalid.\n"
            "  Must start with a lowercase letter and contain only lowercase letters, digits, and hyphens.\n"
            "  Example: 'my-angular-app'"
        )
        sys.exit(1)


def validate_coverage_threshold():
    threshold_str = "{{ cookiecutter.coverage_threshold }}"
    try:
        threshold = int(threshold_str)
    except ValueError:
        print(
            f"ERROR: coverage_threshold '{threshold_str}' is not a valid integer.\n"
            "  Must be an integer between 1 and 100."
        )
        sys.exit(1)

    if not (1 <= threshold <= 100):
        print(
            f"ERROR: coverage_threshold '{threshold}' is out of range.\n"
            "  Must be an integer between 1 and 100."
        )
        sys.exit(1)


def validate_author_email():
    email = "{{ cookiecutter.author_email }}"
    if "@" not in email:
        print(
            f"ERROR: author_email '{email}' does not appear to be a valid email address.\n"
            "  Must contain '@'. Example: 'you@example.com'"
        )
        sys.exit(1)


if __name__ == "__main__":
    validate_project_slug()
    validate_coverage_threshold()
    validate_author_email()
    print("Pre-generation validation passed.")
