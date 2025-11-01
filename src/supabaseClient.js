import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://guwxhukrhfcdrmmwumym.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1d3hodWtyaGZjZHJtbXd1bXltIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4OTU5MDMsImV4cCI6MjA3NzQ3MTkwM30.w6A6RNFvdjK7FXxThEiVne95TsimG2RYAaAnOXUX4CY'
export const supabase = createClient(supabaseUrl, supabaseKey)
