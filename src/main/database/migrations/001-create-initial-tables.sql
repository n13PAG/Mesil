CREATE TABLE images (
    id TEXT PRIMARY KEY,
    file_path TEXT NOT NULL, 
    mime_type TEXT,
    width INTEGER,
    height INTEGER,
    file_size INTEGER, -- whole number of bytes
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE project_images (
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  image_id TEXT NOT NULL REFERENCES images(id) ON DELETE RESTRICT,
  PRIMARY KEY (project_id, image_id)
);

CREATE TABLE collections (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE collection_images (
  collection_id TEXT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  image_id TEXT NOT NULL REFERENCES images(id) ON DELETE RESTRICT,
  position INTEGER NOT NULL,
  PRIMARY KEY (collection_id, image_id),
  UNIQUE (collection_id, position)
);

CREATE TABLE boards (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE board_items (
  id TEXT PRIMARY KEY,
  board_id TEXT NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  image_id TEXT NOT NULL REFERENCES images(id) ON DELETE RESTRICT,
  x REAL NOT NULL,
  y REAL NOT NULL,
  width REAL,
  height REAL,
  z_index INTEGER NOT NULL DEFAULT 0
);

-- A collection can be linked to a board. This records the link itself
CREATE TABLE board_collection_links (
  id TEXT PRIMARY KEY,
  board_id TEXT NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  collection_id TEXT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (board_id, collection_id)
);

-- Records which images from that collection were pulled onto the board.
-- Each selected image points to its actual board placement
CREATE TABLE board_collection_items (
  link_id TEXT NOT NULL REFERENCES board_collection_links(id) ON DELETE CASCADE,
  board_item_id TEXT NOT NULL REFERENCES board_items(id) ON DELETE CASCADE,
  PRIMARY KEY (link_id, board_item_id)
);