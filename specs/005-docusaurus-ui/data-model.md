# Data Model: Docusaurus Documentation Site

## Entities

### Documentation Page
- **Fields**:
  - id: string (unique identifier)
  - title: string (page title)
  - content: string (markdown content)
  - path: string (URL path)
  - metadata: object (frontmatter data like description, tags, etc.)
  - createdAt: datetime
  - updatedAt: datetime
  - author: string (optional)
  - category: string (documentation category)
  - parentPage: string (optional, for hierarchical navigation)
  - children: array (sub-pages in navigation hierarchy)

- **Validation rules**:
  - title must not be empty
  - path must follow URL standards
  - content must be valid markdown
  - path must be unique across all pages

### Navigation Structure
- **Fields**:
  - id: string (unique identifier)
  - label: string (display name)
  - type: enum (link, doc, category)
  - href: string (for type=link)
  - docId: string (for type=doc, references Documentation Page)
  - items: array (for type=category, contains nested navigation items)
  - collapsible: boolean (can the category be collapsed)
  - collapsed: boolean (default collapsed state)

- **Validation rules**:
  - label must not be empty
  - href must be valid URL for type=link
  - docId must reference existing Documentation Page for type=doc

### Visual Theme
- **Fields**:
  - id: string (unique identifier)
  - name: string (theme name)
  - primaryColor: string (hex color code)
  - secondaryColor: string (hex color code)
  - fontFamily: string (font family name)
  - fontSize: string (base font size)
  - breakpoints: object (responsive breakpoints)
  - customCSS: string (additional CSS overrides)
  - isDefault: boolean (is this the default theme)

- **Validation rules**:
  - color values must be valid hex codes
  - font family must be available
  - breakpoints must be numeric values

### User Session
- **Fields**:
  - id: string (session identifier)
  - preferences: object (user preferences like theme, font size)
  - lastVisitedPages: array (recently visited pages)
  - searchHistory: array (recent search queries)

- **Validation rules**:
  - preferences must be valid JSON
  - arrays must have reasonable size limits

## Relationships
- Documentation Page can have one parent page and multiple child pages (hierarchical structure)
- Navigation Structure items reference Documentation Pages
- Visual Theme is applied to Documentation Pages