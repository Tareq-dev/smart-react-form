export const v = {
  /* ================= REQUIRED ================= */
  required:
    (msg = "Required field !") =>
    (val) => {
      // checkbox support
      if (typeof val === "boolean") {
        return val ? null : msg;
      }

      // file support
      if (val instanceof File) {
        return val.size > 0 ? null : msg;
      }

      // string / number
      if (val === undefined || val === null) return msg;
      if (typeof val === "string" && val.trim() === "") return msg;

      return null;
    },

  /* ================= NUMBER ================= */
  number:
    (msg = "Must be a number!") =>
    (val) =>
      val === undefined || val === null || val === ""
        ? null
        : typeof val !== "number" || Number.isNaN(val)
        ? msg
        : null,

  /* ================= INTEGER ================= */
  integer:
    (msg = "Must be an integer!") =>
    (val) =>
      val === undefined || val === null || val === ""
        ? null
        : !Number.isInteger(val)
        ? msg
        : null,

  /* ================= POSITIVE ================= */
  positive:
    (msg = "Must be a positive number!") =>
    (val) =>
      val === undefined || val === null || val === ""
        ? null
        : val <= 0
        ? msg
        : null,

  /* ================= MIN LENGTH ================= */
  minLen: (len, msg) => (val) =>
    val && val.length < len ? msg || `Min ${len} chars !` : null,

  /* ================= MIN NUMBER ================= */
  min: (n, msg) => (val) => val < n ? msg || `Min ${n} !` : null,

  /* ================= EXACT LENGTH ================= */
  exactLen: (len, msg) => (val) =>
    val && val.length !== len ? msg || `Must be ${len} characters !` : null,

  /* ================= STARTS WITH ================= */
  startsWith: (s, msg) => (val) =>
    val && !val.startsWith(s) ? msg || `Must start with ${s} !` : null,

  /* ================= EMAIL ================= */
  email:
    (msg = "Invalid email address!") =>
    (val) =>
      val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? msg : null,

  /* ================= BANGLADESH PHONE ================= */
  phoneBD:
    (msg = "Invalid Bangladeshi phone number!") =>
    (val) =>
      val && !/^\+8801[3-9]\d{8}$/.test(val) ? msg : null,

  /* ================= ONE OF ================= */
  oneOf: (list, msg) => (val) =>
    val && !list.includes(val)
      ? msg || `Must be one of: ${list.join(", ")}`
      : null,

  /* ================= FILE SIZE ================= */
  fileSize: (kb, msg) => (file) =>
    file && file.size / 1024 > kb ? msg || `Max file size ${kb}kb !` : null,
};
