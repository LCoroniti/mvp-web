// In production the app is served by the Spring Boot server itself, so the
// base URL stays empty (see .env). During development (.env.development)
// requests go to the locally running backend on port 8080.
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL ?? "";

export default API_BASE_URL;