import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// --- Supabase config ---
const supabaseUrl = 'https://zyfqthzmtmcymmpxjiqr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5ZnF0aHptdG1jeW1tcHhqaXFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA5NDAwNjgsImV4cCI6MjA4NjUxNjA2OH0.fp-ycuEDzmTLB7DrkgKwZaL7gEH2QVz3cvkwTjksNYg'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// --- Allowed emails ---
const allowedEmails = ["clode.moradi@gmail.com"]

// --- Create login form dynamically ---
function showLoginForm() {
  const container = document.getElementById('app')
  container.innerHTML = ''

  const form = document.createElement('form')
  form.style.maxWidth = "400px"
  form.style.margin = "100px auto"
  form.style.textAlign = "center"
  form.style.fontFamily = "sans-serif"

  const input = document.createElement('input')
  input.type = "email"
  input.placeholder = "Enter your work email"
  input.style.padding = "10px"
  input.style.width = "100%"
  input.style.marginBottom = "10px"
  input.required = true

  const btn = document.createElement('button')
  btn.type = "submit"
  btn.textContent = "Send Magic Link"
  btn.style.padding = "10px 20px"
  btn.style.cursor = "pointer"

  const message = document.createElement('div')
  message.style.marginTop = "10px"
  message.style.color = "red"

  form.appendChild(input)
  form.appendChild(btn)
  form.appendChild(message)
  container.appendChild(form)

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const email = input.value.trim()

    if (!allowedEmails.includes(email)) {
      message.textContent = "Access denied: use your work email"
      return
    }

    await supabase.auth.signInWithOtp({ email })
    message.style.color = "green"
    message.textContent = "Magic link sent! Check your email."
    input.value = ""
  })
}

// --- Logout button ---
function addLogoutButton() {
  const btn = document.createElement('button')
  btn.textContent = "Logout"
  btn.style.position = "fixed"
  btn.style.top = "10px"
  btn.style.right = "10px"
  btn.style.padding = "8px 12px"
  btn.style.background = "#f44336"
  btn.style.color = "#fff"
  btn.style.border = "none"
  btn.style.borderRadius = "4px"
  btn.style.cursor = "pointer"
  btn.onclick = async () => {
    await supabase.auth.signOut()
    location.reload()
  }
  document.body.appendChild(btn)
}

// --- Main auth check ---
async function checkAuth() {
  // 1️⃣ Handle magic link callback
  const { data: { session }, error } = await supabase.auth.getSessionFromUrl({ storeSession: true })
  if (error) console.error("Error processing magic link:", error)

  // 2️⃣ Check current session
  const { data: { session: currentSession } } = await supabase.auth.getSession()

  if (!currentSession) {
    showLoginForm()
  } else {
    // Clean URL so ?access_token=... doesn't stay
    history.replaceState(null, '', window.location.pathname)

    // Logged in → show iframe
    const iframe = document.createElement('iframe')
    iframe.src = "https://steady-advisor-insights.lovable.app"
    iframe.style.width = '100%'
    iframe.style.height
