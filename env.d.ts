
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
  // añade aquí otras variables que uses, por ejemplo:
  // readonly VITE_ANOTHER_VAR?: string
}

interface ImportMeta {
  readonly env: "http://127.0.0.1:8000"
}
