import pg from 'pg'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const { Client } = pg
const __dirname = dirname(fileURLToPath(import.meta.url))

const sql = readFileSync(join(__dirname, '../supabase/schema.sql'), 'utf8')

const client = new Client({
  connectionString: `postgresql://postgres.cbdlifguzlywmohywkjv:Scrap2024@aws-1-ca-central-1.pooler.supabase.com:5432/postgres`,
  ssl: { rejectUnauthorized: false }
})

try {
  await client.connect()
  console.log('Connected to database...')
  await client.query(sql)
  console.log('✅ Database schema created successfully!')
} catch (err) {
  console.error('Error:', err.message)
} finally {
  await client.end()
}
