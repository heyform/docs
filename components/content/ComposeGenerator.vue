<template>
  <div class="[&:not(:first-child)]:mt-5">
    <div class="grid gap-4">
      <!-- The image choice belongs to the database, so the two share a row -->
      <div class="grid gap-4" :class="database === 'mongo' && 'sm:grid-cols-2'">
        <div class="grid gap-1.5">
          <UiLabel for="compose-database">
            Database
          </UiLabel>
          <select id="compose-database" v-model="database" :class="controlClass">
            <option value="mongo">
              MongoDB
            </option>
            <option value="postgres">
              PostgreSQL
            </option>
          </select>
        </div>

        <div v-if="database === 'mongo'" class="grid gap-1.5">
          <UiLabel for="compose-mongo-image">
            MongoDB image
          </UiLabel>
          <select id="compose-mongo-image" v-model="mongoImage" :class="controlClass">
            <option value="official">
              MongoDB (official)
            </option>
            <option value="percona">
              Percona Server for MongoDB
            </option>
          </select>
        </div>
      </div>

      <div class="grid gap-1.5">
        <UiLabel for="compose-cache">
          Cache
        </UiLabel>
        <select id="compose-cache" v-model="cache" :class="controlClass">
          <option value="redis">
            Redis
          </option>
          <option value="keydb">
            KeyDB
          </option>
        </select>
      </div>

      <div class="grid gap-1.5">
        <UiLabel for="compose-deployment">
          Deployment
        </UiLabel>
        <select id="compose-deployment" v-model="deployment" :class="controlClass">
          <option value="local">
            Local computer
          </option>
          <option value="public">
            Public server
          </option>
        </select>
      </div>

      <div v-if="deployment === 'public'" class="grid gap-1.5">
        <UiLabel for="compose-domain">
          Domain
        </UiLabel>
        <input
          id="compose-domain"
          v-model="domainInput"
          type="text"
          inputmode="url"
          autocomplete="off"
          spellcheck="false"
          :placeholder="DEFAULT_DOMAIN"
          :class="controlClass"
        >
      </div>
    </div>

    <MDC :value="markdown" />
  </div>
</template>

<script setup lang="ts">
const DEFAULT_DOMAIN = 'form.yourcompany.com';

const controlClass
  = 'flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring';

const database = ref<'mongo' | 'postgres'>('mongo');
const mongoImage = ref<'percona' | 'official'>('official');
const cache = ref<'keydb' | 'redis'>('redis');
const deployment = ref<'local' | 'public'>('local');
const domainInput = ref('');

// Accept a pasted URL as well as a bare host name; keep only host name characters.
const domain = computed(() =>
  domainInput.value
    .trim()
    .replace(/^[a-z]+:\/\//i, '')
    .replace(/\/.*$/, '')
    .replace(/[^\w.:-]/g, '') || DEFAULT_DOMAIN,
);

const compose = computed(() => {
  const dbService = database.value === 'postgres' ? 'postgres' : 'mongo';
  const homepageUrl = deployment.value === 'public' ? `http://${domain.value}` : 'http://127.0.0.1:9157';

  const databaseEnv = database.value === 'postgres'
    ? [
        '      DATABASE_DIALECT: postgres',
        '      DATABASE_URL: \'postgresql://heyform:heyform@postgres:5432/heyform\'',
      ]
    : ['      MONGO_URI: \'mongodb://mongo:27017/heyform\''];

  const databaseService = database.value === 'postgres'
    ? [
        '  postgres:',
        '    image: postgres:17',
        '    restart: always',
        '    environment:',
        '      POSTGRES_USER: heyform',
        '      POSTGRES_PASSWORD: heyform',
        '      POSTGRES_DB: heyform',
        '    volumes:',
        '      # Persist PostgreSQL data',
        '      - postgres_data:/var/lib/postgresql/data',
      ]
    : [
        '  mongo:',
        `    image: ${mongoImage.value === 'official' ? 'mongo:latest' : 'percona/percona-server-mongodb:latest'}`,
        '    restart: always',
        '    volumes:',
        '      # Persist MongoDB data',
        '      - mongodb_data:/data/db',
      ];

  const cacheService = cache.value === 'redis'
    ? [
        '  redis:',
        '    image: redis:latest',
        '    restart: always',
        '    command: redis-server --appendonly yes',
        '    volumes:',
        '      # Persist Redis data',
        '      - redis:/data',
      ]
    : [
        '  keydb:',
        '    image: eqalpha/keydb:x86_64_v6.3.3',
        '    restart: always',
        '    command: keydb-server --appendonly yes --protected-mode no',
        '    volumes:',
        '      # Persist KeyDB data',
        '      - keydb:/data',
      ];

  return [
    'services:',
    '  heyform:',
    '    image: heyform/community-edition:latest',
    '    restart: always',
    '    volumes:',
    '      # Persist uploaded files',
    '      - ./assets:/app/packages/server/static/upload',
    '    depends_on:',
    `      - ${dbService}`,
    `      - ${cache.value}`,
    '    ports:',
    '      - \'9157:9157\'',
    '    environment:',
    `      APP_HOMEPAGE_URL: ${homepageUrl}`,
    '      SESSION_KEY: key1',
    '      FORM_ENCRYPTION_KEY: key2',
    ...databaseEnv,
    `      REDIS_HOST: ${cache.value}`,
    '      REDIS_PORT: 6379',
    '',
    ...databaseService,
    '',
    ...cacheService,
    '',
    'volumes:',
    `  ${database.value === 'postgres' ? 'postgres_data' : 'mongodb_data'}:`,
    `  ${cache.value}:`,
  ].join('\n');
});

const nginx = computed(() => [
  '# Nginx config',
  '# To deploy to a public server, you will also need to configure nginx for reverse proxying the NodeJs program',
  '',
  'server {',
  '  listen 80;',
  `  server_name ${domain.value};`,
  '',
  '  location / {',
  '    proxy_pass http://heyform:9157;',
  '    proxy_set_header Host $host;',
  '    proxy_set_header X-Real-IP $remote_addr;',
  '    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;',
  '    proxy_set_header REMOTE-HOST $remote_addr;',
  '  }',
  '}',
].join('\n'));

const markdown = computed(() => {
  const blocks = [`\`\`\`yaml [docker-compose.yml]\n${compose.value}\n\`\`\``];
  if (deployment.value === 'public')
    blocks.push(`\`\`\`yaml [nginx.conf]\n${nginx.value}\n\`\`\``);
  return blocks.join('\n\n');
});
</script>
