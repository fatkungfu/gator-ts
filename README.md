# gator RSS Feed Aggregator

A command-line RSS feed aggregator built with TypeScript that helps you follow and aggregate RSS feeds.

## Prerequisites

- Node.js v22.15.0 (or use nvm to manage Node versions)
- PostgreSQL 15 database
- npm or yarn package manager

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a config file at `~/.gatorconfig.json` with the following structure:

```json
{
  "db_url": "postgres://username:password@localhost:5432/your_database",
  "current_user_name": ""
}
```

## Database Setup

1. Create a PostgreSQL database
2. Run migrations:

```bash
npm run migrate
```

## Usage

Start the CLI with:

```bash
npm start <command> [args...]
```

### Available Commands

- **Register a new user**:

```bash
npm start register <username>
```

- **Login as existing user**:

```bash
npm start login <username>
```

- **Add a new RSS feed**:

```bash
npm start addfeed <feed_name> <feed_url>
```

- **List all feeds**:

```bash
npm start feeds
```

- **Follow a feed**:

```bash
npm start follow <feed_url>
```

- **List followed feeds**:

```bash
npm start following
```

- **Browse posts**:

```bash
npm start browse [limit]
```

- **Start feed aggregation**:

```bash
npm start agg <duration>
```

Duration format: `1h`, `30m`, `15s`, or `3500ms`

## Examples

```bash
# Register a new user
npm start register john_doe

# Add an RSS feed
npm start addfeed "Tech News" "https://example.com/feed.xml"

# Start aggregating feeds every 15 minutes
npm start agg 15m
```

## Notes

- You must be logged in to use most commands
- The aggregator will continue running until you press Ctrl+C
- Posts are automatically deduplicated by URL
