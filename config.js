// Public values. The publishable key is designed to sit in browser code; Row Level Security in the database protects the data.
const SUPABASE_URL = "https://dnfpxpcximpkhslbjuat.supabase.co";
const SUPABASE_KEY = "sb_publishable_peqDglUUZ_rN2x3YcDCSeQ_UnhRyefa";
// Free USDA FoodData Central key for the food search (public by design, rate-limited only). Personal key (3,600 requests/hour), signed up with awwab.idris21@gmail.com.
const USDA_KEY = "xXsVgSnx8ZC2img1HtMEqFYoGe0k9ZPy0RDIizfi";
// Reminder notifications (Supabase Edge Function send-reminders).
const PUSH_URL = SUPABASE_URL + "/functions/v1/send-reminders";
