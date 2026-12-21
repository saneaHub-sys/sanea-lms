/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_USE_MOCK_API?: string
  /** International format, for example 201012345678. */
  readonly VITE_WHATSAPP_NUMBER?: string
}
