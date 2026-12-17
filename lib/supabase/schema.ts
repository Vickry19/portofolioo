export const createProjectSchema = {
  name: 'projects',
  columns: [
    { name: 'id', type: 'uuid', isPrimary: true, isNullable: false },
    { name: 'title', type: 'text', isNullable: false },
    { name: 'description', type: 'text', isNullable: false },
    { name: 'short_description', type: 'text', isNullable: true },
    { name: 'github_url', type: 'text', isNullable: true },
    { name: 'live_url', type: 'text', isNullable: true },
    { name: 'tech_stack', type: 'text[]', isNullable: true },
    { name: 'featured_image', type: 'text', isNullable: true },
    { name: 'order', type: 'integer', isNullable: false, defaultValue: 0 },
    { name: 'created_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
  ],
};

export const createBlogSchema = {
  name: 'blog_posts',
  columns: [
    { name: 'id', type: 'uuid', isPrimary: true, isNullable: false },
    { name: 'title', type: 'text', isNullable: false },
    { name: 'slug', type: 'text', isNullable: false, unique: true },
    { name: 'excerpt', type: 'text', isNullable: false },
    { name: 'content', type: 'text', isNullable: false },
    { name: 'cover_image', type: 'text', isNullable: true },
    { name: 'author', type: 'text', isNullable: false },
    { name: 'published_at', type: 'timestamp', isNullable: true },
    { name: 'is_published', type: 'boolean', isNullable: false, defaultValue: false },
    { name: 'created_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
    { name: 'updated_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
  ],
};

export const createContactSchema = {
  name: 'contact_messages',
  columns: [
    { name: 'id', type: 'uuid', isPrimary: true, isNullable: false },
    { name: 'name', type: 'text', isNullable: false },
    { name: 'email', type: 'text', isNullable: false },
    { name: 'subject', type: 'text', isNullable: false },
    { name: 'message', type: 'text', isNullable: false },
    { name: 'is_read', type: 'boolean', isNullable: false, defaultValue: false },
    { name: 'created_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
  ],
};

export const createProfileSchema = {
  name: 'profile',
  columns: [
    { name: 'id', type: 'uuid', isPrimary: true, isNullable: false },
    { name: 'full_name', type: 'text', isNullable: false },
    { name: 'short_bio', type: 'text', isNullable: false },
    { name: 'bio', type: 'text', isNullable: false },
    { name: 'email', type: 'text', isNullable: false, unique: true },
    { name: 'avatar_url', type: 'text', isNullable: true },
    { name: 'location', type: 'text', isNullable: true },
    { name: 'github_url', type: 'text', isNullable: true },
    { name: 'linkedin_url', type: 'text', isNullable: true },
    { name: 'twitter_url', type: 'text', isNullable: true },
    { name: 'updated_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
  ],
};

export const createPortfolioContentSchema = {
  name: 'portfolio_content',
  columns: [
    { name: 'id', type: 'text', isPrimary: true, isNullable: false, defaultValue: 'main' },
    { name: 'content', type: 'jsonb', isNullable: false },
    { name: 'updated_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
  ],
};

export const createCertificateSchema = {
  name: 'certificates',
  columns: [
    { name: 'id', type: 'uuid', isPrimary: true, isNullable: false },
    { name: 'title', type: 'text', isNullable: false },
    { name: 'description', type: 'text', isNullable: true },
    { name: 'issuing_organization', type: 'text', isNullable: false },
    { name: 'issue_date', type: 'date', isNullable: true },
    { name: 'expiry_date', type: 'date', isNullable: true },
    { name: 'credential_id', type: 'text', isNullable: true },
    { name: 'credential_url', type: 'text', isNullable: true },
    { name: 'file_url', type: 'text', isNullable: true },
    { name: 'thumbnail_url', type: 'text', isNullable: true },
    { name: 'is_verified', type: 'boolean', isNullable: false, defaultValue: false },
    { name: 'order', type: 'integer', isNullable: false, defaultValue: 0 },
    { name: 'category', type: 'text', isNullable: true },
    { name: 'level', type: 'text', isNullable: true },
    { name: 'created_at', type: 'timestamp', isNullable: false, defaultValue: 'now()' },
  ],
};
