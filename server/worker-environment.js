// Local helpers use their explicit interpreter, the owner's existing provider
// login and model caches. Shell credentials and runtime injection flags stay out.
const allowed = [
  "HOME",
  "USER",
  "LOGNAME",
  "TMPDIR",
  "TMP",
  "TEMP",
  "PATH",
  "LANG",
  "LC_ALL",
  "TZ",
  "XDG_CACHE_HOME",
  "XDG_CONFIG_HOME",
  "HF_HOME",
  "HERMES_HOME",
  "CODEX_HOME",
  "SSL_CERT_FILE",
  "REQUESTS_CA_BUNDLE",
  "NODE_EXTRA_CA_CERTS",
];
export function workerEnvironment(env = process.env) {
  return Object.fromEntries(
    allowed
      .filter((key) => env[key] !== undefined)
      .map((key) => [key, env[key]]),
  );
}
