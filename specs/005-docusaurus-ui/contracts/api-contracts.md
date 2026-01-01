# API Contracts: Docusaurus Documentation Site

## Navigation API

### Get Breadcrumb Trail
- **Endpoint**: `GET /api/navigation/breadcrumb/{pagePath}`
- **Description**: Retrieves the breadcrumb trail for a given page path
- **Request**:
  - Path parameter: `pagePath` (string) - The path of the current page
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "breadcrumbs": [
        {
          "label": "string",
          "path": "string"
        }
      ]
    }
    ```
- **Error Response**:
  - 404 Not Found: If page path doesn't exist

### Get Sidebar Navigation
- **Endpoint**: `GET /api/navigation/sidebar`
- **Description**: Retrieves the complete sidebar navigation structure
- **Request**: None
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "navigation": [
        {
          "type": "category|doc|link",
          "label": "string",
          "href": "string (optional)",
          "docId": "string (optional)",
          "items": "array (optional)",
          "collapsible": "boolean (optional)",
          "collapsed": "boolean (optional)"
        }
      ]
    }
    ```

## Theme API

### Get Current Theme
- **Endpoint**: `GET /api/theme/current`
- **Description**: Retrieves the current visual theme configuration
- **Request**: None
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "id": "string",
      "name": "string",
      "primaryColor": "string",
      "secondaryColor": "string",
      "fontFamily": "string",
      "fontSize": "string",
      "breakpoints": "object",
      "customCSS": "string"
    }
    ```

### Update User Theme Preference
- **Endpoint**: `POST /api/theme/preference`
- **Description**: Updates the user's preferred theme
- **Request**:
  - Body:
    ```json
    {
      "themeId": "string"
    }
    ```
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "success": "boolean",
      "message": "string"
    }
    ```

## Search API

### Search Documentation
- **Endpoint**: `GET /api/search`
- **Description**: Searches documentation content with fuzzy matching
- **Request**:
  - Query parameters:
    - `query`: "string" - Search query
    - `limit`: "number (optional)" - Maximum results to return
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "results": [
        {
          "title": "string",
          "path": "string",
          "excerpt": "string"
        }
      ]
    }
    ```

## User Preferences API

### Get User Preferences
- **Endpoint**: `GET /api/user/preferences`
- **Description**: Retrieves the current user's preferences
- **Request**: None
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "preferences": {
        "theme": "string",
        "fontSize": "string",
        "recentPages": "array"
      }
    }
    ```

### Update User Preferences
- **Endpoint**: `POST /api/user/preferences`
- **Description**: Updates the current user's preferences
- **Request**:
  - Body:
    ```json
    {
      "preferences": {
        "theme": "string",
        "fontSize": "string"
      }
    }
    ```
- **Response**:
  - Status: 200 OK
  - Body:
    ```json
    {
      "success": "boolean",
      "message": "string"
    }
    ```