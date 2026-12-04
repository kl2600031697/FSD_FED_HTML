# Project instructions

## Project type

- This workspace contains standalone HTML and CSS examples for an FSD/FEDF course; it is not a package-based application.
- Preserve the existing learning-example structure. Do not introduce build tools, frameworks, dependencies, or package-manager files unless the user explicitly requests them.
- Keep examples easy to open directly in a browser. Prefer a single self-contained HTML file with embedded CSS unless the task clearly calls for separate assets.

## HTML conventions

- Use HTML5 document structure: `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">`, and a `<meta name="viewport">` element.
- Give the document a descriptive `<title>`.
- Use lowercase HTML tags and attributes consistently when editing or creating files.
- Preserve the existing simple element names and CSS class naming style unless the task requires an accessibility or semantic improvement.
- Use semantic HTML when it improves structure, such as `<header>`, `<main>`, `<section>`, `<table>`, or `<label>`.
- Keep markup readable with consistent indentation (four spaces) and one logical element or class rule per line.
- Avoid inline JavaScript or external libraries for small layout examples.

## CSS conventions

- Keep page-specific styles in the `<style>` block in the HTML file unless separate CSS is already established for that example.
- Use existing selector names when updating a file. For flex examples, use `.container` and `.box`; for grid examples, use `.container` and `.Item`.
- Preserve the simple, instructional CSS style: short declarations, visible spacing, and clear layout properties.
- Use flexbox for flex-layout examples and CSS Grid for grid-layout examples.
- Ensure layout changes remain understandable for beginners: use descriptive property names and avoid CSS abstractions that hide basic behavior.

## File organization

- Add new standalone exercises as HTML files at the workspace root or in the clearly named example folder they belong to.
- Do not rename or reorganize existing examples without a direct request.
- Keep educational assets such as tags and layout demonstrations in their existing folders:
  - `breaktag/`
  - `colour/`
  - `table/`
- Do not add generated output, screenshots, caches, or package-manager artifacts to the workspace.

## Making changes

- Make the smallest complete change that addresses the request.
- Preserve unrelated content and existing examples.
- Prefer native HTML and CSS solutions over JavaScript unless behavior cannot be implemented declaratively.
- Fix syntax issues only in the file or section directly related to the request, not unrelated pre-existing mistakes.
- After editing HTML or CSS, verify the document structure and check for obvious malformed tags, missing closing tags, duplicate or mismatched class attributes, and invalid nested elements.

## Validation

- There is no test suite or build command configured.
- Open the changed `.html` file in a browser or use a local static server if browser validation is needed.
- Visually confirm responsive layout, flex/grid behavior, and table rendering where relevant.
