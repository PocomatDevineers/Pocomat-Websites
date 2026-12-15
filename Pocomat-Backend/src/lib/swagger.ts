// Builds the OpenAPI 3.0.3 specification for the Pocomat API.
// Resource routes and request schemas are derived directly from `resources`
// and `src/lib/validation.ts` so the docs stay in sync with the server.
import { z } from "zod";
import { MAX_UPLOAD_BYTES, MEDIA_TYPES } from "./media.js";
import { adminAccount } from "./validation.js";
import { resources, type ResourceDef } from "../routes/resources.js";
import { SECTION_NAME, type Section } from "../sections.js";

const SECTION_TAG: Record<Section, string> = {
  academy: "Computer Academy",
  study: "Abroad Study",
  devineers: "Web Devineers",
};

const ADMIN_READ_SECURITY = [{ cookieAuth: [] }];
const ADMIN_WRITE_SECURITY = [{ cookieAuth: [], csrfToken: [] }];

function toOpenApiSchema(schema: z.ZodType): Record<string, unknown> {
  const json = z.toJSONSchema(schema, {
    io: "input",
    unrepresentable: "any",
    target: "openapi-3.0",
  }) as Record<string, unknown>;
  delete json.$schema;
  return json;
}

const errorResponse = (description: string) => ({
  description,
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/ErrorResponse" },
    },
  },
});

const idParam = {
  name: "id",
  in: "path",
  required: true,
  schema: { type: "string", pattern: "^[a-f0-9]{24}$" },
  description: "MongoDB ObjectId",
};

function addResourcePaths(paths: Record<string, Record<string, unknown>>, def: ResourceDef) {
  const basePath = `/api/${def.key}`;
  const itemPath = `${basePath}/{id}`;
  const tag = SECTION_TAG[def.section];
  const sectionLabel = SECTION_NAME[def.section];

  const listParams: Record<string, unknown>[] = [];
  if (def.type === "content") {
    listParams.push({
      name: "all",
      in: "query",
      required: false,
      schema: { type: "string", enum: ["true"] },
      description: `Include draft and archived items (requires ${sectionLabel} admin session).`,
    });
  }
  for (const filter of def.filters || []) {
    listParams.push({
      name: filter,
      in: "query",
      required: false,
      schema: { type: "string" },
      description: `Filter results by ${filter}.`,
    });
  }

  const baseOps: Record<string, unknown> = {
    get: {
      tags: [tag],
      summary: `List ${def.label.toLowerCase()}s (${def.key})`,
      description:
        def.type === "content"
          ? `Returns published items publicly, or all items when \`?all=true\` is passed with a ${sectionLabel} admin session.`
          : `Requires a ${sectionLabel} admin session.`,
      ...(def.type !== "content" ? { security: ADMIN_READ_SECURITY } : {}),
      ...(listParams.length ? { parameters: listParams } : {}),
      responses: {
        "200": {
          description: `Array of ${def.label.toLowerCase()} records`,
          content: {
            "application/json": {
              schema: { type: "array", items: { type: "object", additionalProperties: true } },
            },
          },
        },
        ...(def.type !== "content"
          ? { "401": errorResponse("Not signed in"), "403": errorResponse("Wrong section") }
          : {}),
      },
    },
  };

  const itemOps: Record<string, unknown> = {
    get: {
      tags: [tag],
      summary: `Get ${def.label.toLowerCase()} by ID (${def.key})`,
      description:
        def.type === "content"
          ? `Returns a published item publicly, or any status with \`?all=true\` as a ${sectionLabel} admin.`
          : `Requires a ${sectionLabel} admin session.`,
      ...(def.type !== "content" ? { security: ADMIN_READ_SECURITY } : {}),
      parameters:
        def.type === "content"
          ? [
              idParam,
              {
                name: "all",
                in: "query",
                required: false,
                schema: { type: "string", enum: ["true"] },
                description: "Allow fetching draft or archived items (admin only).",
              },
            ]
          : [idParam],
      responses: {
        "200": {
          description: `${def.label} record`,
          content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
        },
        "404": errorResponse(`${def.label} not found`),
      },
    },
    delete: {
      tags: [tag],
      summary: `Delete ${def.label.toLowerCase()} (${def.key})`,
      description: `Deletes the record and removes any unused uploaded Cloudinary/local media files referenced only by it. Requires ${sectionLabel} admin session + CSRF token.`,
      security: ADMIN_WRITE_SECURITY,
      parameters: [idParam],
      responses: {
        "200": {
          description: "Deleted",
          content: {
            "application/json": {
              schema: { type: "object", properties: { message: { type: "string" } } },
            },
          },
        },
        "401": errorResponse("Not signed in"),
        "403": errorResponse("Wrong section or invalid CSRF token"),
        "404": errorResponse(`${def.label} not found`),
      },
    },
  };

  if (def.type === "request" && def.form) {
    baseOps.post = {
      tags: [tag],
      summary: `Submit ${def.label.toLowerCase()} (${def.key})`,
      description:
        "Public website form submission (rate-limited). Sends an admin notification email and a receipt email with the reference ID if an email address is provided.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: toOpenApiSchema(def.form),
          },
        },
      },
      responses: {
        "201": {
          description: "Submission saved",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: { type: "boolean", example: true },
                  reference: { type: "string", description: "MongoDB ObjectId reference" },
                },
                required: ["success", "reference"],
              },
            },
          },
        },
        "400": errorResponse("Validation failed"),
        "429": errorResponse("Too many requests"),
      },
    };

    if (def.studentModel) {
      paths[`${itemPath}/accept`] = {
        put: {
          tags: [tag],
          summary: `Accept ${def.label.toLowerCase()} (${def.key})`,
          description: `Atomically marks the enrollment as accepted and creates a verified student record. Requires ${sectionLabel} admin session + CSRF token.`,
          security: ADMIN_WRITE_SECURITY,
          parameters: [idParam],
          responses: {
            "200": {
              description: "Enrollment accepted and student created",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      enrollment: { type: "object", additionalProperties: true },
                      student: { type: "object", additionalProperties: true },
                    },
                  },
                },
              },
            },
            "404": errorResponse(`${def.label} not found`),
            "409": errorResponse("Enrollment already accepted"),
          },
        },
      };
      paths[`${itemPath}/reject`] = {
        put: {
          tags: [tag],
          summary: `Reject ${def.label.toLowerCase()} (${def.key})`,
          description: `Marks the enrollment as rejected (auto-purged after 24 hours). Requires ${sectionLabel} admin session + CSRF token.`,
          security: ADMIN_WRITE_SECURITY,
          parameters: [idParam],
          responses: {
            "200": {
              description: "Enrollment rejected",
              content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
            },
            "404": errorResponse(`${def.label} not found`),
          },
        },
      };
    } else {
      paths[`${itemPath}/read`] = {
        patch: {
          tags: [tag],
          summary: `Mark ${def.label.toLowerCase()} read/unread (${def.key})`,
          description: `Updates the read flag. Requires ${sectionLabel} admin session + CSRF token.`,
          security: ADMIN_WRITE_SECURITY,
          parameters: [idParam],
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { read: { type: "boolean", default: true } },
                },
              },
            },
          },
          responses: {
            "200": {
              description: "Updated record",
              content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
            },
            "400": errorResponse("Invalid read flag"),
            "404": errorResponse(`${def.label} not found`),
          },
        },
      };
    }
  } else if (def.schema) {
    baseOps.post = {
      tags: [tag],
      summary: `Create ${def.label.toLowerCase()} (${def.key})`,
      description: `Requires ${sectionLabel} admin session + CSRF token.`,
      security: ADMIN_WRITE_SECURITY,
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: toOpenApiSchema(def.schema),
          },
        },
      },
      responses: {
        "201": {
          description: `${def.label} created`,
          content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
        },
        "400": errorResponse("Validation failed"),
        "401": errorResponse("Not signed in"),
        "403": errorResponse("Wrong section or invalid CSRF token"),
        "409": errorResponse("Duplicate unique field (e.g. slug or certificateCode)"),
      },
    };
    itemOps.put = {
      tags: [tag],
      summary: `Update ${def.label.toLowerCase()} (${def.key})`,
      description: `Updates fields on the record and deletes replaced media files from Cloudinary/local storage if unused elsewhere. Requires ${sectionLabel} admin session + CSRF token.`,
      security: ADMIN_WRITE_SECURITY,
      parameters: [idParam],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: toOpenApiSchema(def.schema.partial()),
          },
        },
      },
      responses: {
        "200": {
          description: `${def.label} updated`,
          content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
        },
        "400": errorResponse("Validation failed"),
        "404": errorResponse(`${def.label} not found`),
        "409": errorResponse("Duplicate unique field"),
      },
    };
  }

  paths[basePath] = baseOps;
  paths[itemPath] = itemOps;

  if (def.key === "ca-certificates") {
    paths["/api/ca-certificates/verify/{code}"] = {
      get: {
        tags: [tag],
        summary: "Verify a certificate by code",
        description: "Public rate-limited lookup for Computer Academy certificates.",
        parameters: [
          {
            name: "code",
            in: "path",
            required: true,
            schema: { type: "string", pattern: "^[A-Za-z0-9_-]{3,100}$" },
            description: "Certificate code (case-insensitive)",
          },
        ],
        responses: {
          "200": {
            description: "Certificate found",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    verified: { type: "boolean" },
                    certificate: { type: "object", additionalProperties: true },
                    message: { type: "string" },
                  },
                },
              },
            },
          },
          "400": errorResponse("Invalid certificate ID format"),
          "404": errorResponse("Certificate not found"),
        },
      },
    };
  }

  if (def.key === "wd-team") {
    paths["/api/wd-team/import-original"] = {
      post: {
        tags: [tag],
        summary: "Import built-in team members",
        description:
          "Copies the default team members from `content/team.json` (with any page-editor overrides) into an empty team collection. Requires Web Devineers admin session + CSRF token.",
        security: ADMIN_WRITE_SECURITY,
        responses: {
          "201": {
            description: "Imported team members",
            content: {
              "application/json": {
                schema: { type: "array", items: { type: "object", additionalProperties: true } },
              },
            },
          },
          "409": errorResponse("Team list already has members"),
        },
      },
    };
  }
}

export function buildOpenApiSpec() {
  const maxMb = Math.round(MAX_UPLOAD_BYTES / (1024 * 1024));
  const paths: Record<string, Record<string, unknown>> = {
    "/api/health": {
      get: {
        tags: ["System"],
        summary: "Health check",
        description: "Returns 200 when MongoDB is connected, or 503 when disconnected.",
        responses: {
          "200": {
            description: "Database connected",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    database: { type: "string", example: "connected" },
                  },
                },
              },
            },
          },
          "503": {
            description: "Database disconnected",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "error" },
                    database: { type: "string", example: "disconnected" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/content": {
      get: {
        tags: ["System"],
        summary: "Get published CMS page edits",
        description: "Returns page text/link overrides edited in the admin panel for the public website.",
        responses: {
          "200": {
            description: "CMS content revision and page overrides",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    revision: { type: "integer" },
                    pages: { type: "object", additionalProperties: true },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/status": {
      post: {
        tags: ["System"],
        summary: "Check form submission status",
        description:
          "Allows a visitor to check the status of their submitted form using the 24-character reference ID and the email address they submitted.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["reference", "email"],
                additionalProperties: false,
                properties: {
                  reference: { type: "string", pattern: "^[a-f0-9]{24}$" },
                  email: { type: "string", format: "email", maxLength: 200 },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Request status",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    reference: { type: "string" },
                    kind: { type: "string" },
                    section: { type: "string", enum: ["academy", "study", "devineers"] },
                    sectionName: { type: "string" },
                    status: { type: "string", enum: ["pending", "accepted", "rejected", "received", "seen"] },
                    course: { type: "string" },
                    submittedAt: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
          "400": errorResponse("Invalid reference or email"),
          "404": errorResponse("No matching request found"),
          "429": errorResponse("Too many requests"),
        },
      },
    },

    // ----- Admin Auth -----
    "/api/admin/session": {
      get: {
        tags: ["Admin Auth"],
        summary: "Check current admin session",
        parameters: [
          {
            name: "section",
            in: "query",
            required: false,
            schema: { type: "string", enum: ["academy", "study", "devineers"] },
          },
        ],
        responses: {
          "200": {
            description: "Session state",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    configured: { type: "boolean" },
                    authenticated: { type: "boolean" },
                    email: { type: "string" },
                    name: { type: "string" },
                    role: { type: "string", enum: ["admin", "super-admin"] },
                    section: { type: "string", enum: ["academy", "study", "devineers"] },
                    csrf: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/admin/login": {
      post: {
        tags: ["Admin Auth"],
        summary: "Sign in with admin email and password",
        description:
          "Verifies the admin email and password stored in MongoDB, sets the `HttpOnly` `pocomat_admin` session cookie, and returns the `csrf` token required in the `x-csrf-token` header for state-changing requests.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password", "section"],
                properties: {
                  email: { type: "string", format: "email" },
                  password: { type: "string", format: "password" },
                  section: { type: "string", enum: ["academy", "study", "devineers"] },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Signed in",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    email: { type: "string" },
                    name: { type: "string" },
                    role: { type: "string", enum: ["admin", "super-admin"] },
                    section: { type: "string", enum: ["academy", "study", "devineers"] },
                    csrf: { type: "string" },
                    authenticated: { type: "boolean", example: true },
                  },
                },
              },
            },
          },
          "400": errorResponse("Missing or invalid fields"),
          "401": errorResponse("Invalid email or password"),
          "429": errorResponse("Too many sign-in attempts"),
        },
      },
    },
    "/api/admin/request-otp": {
      post: {
        tags: ["Admin Auth"],
        summary: "Request a 6-digit email sign-in OTP",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "section"],
                properties: {
                  email: { type: "string", format: "email" },
                  section: { type: "string", enum: ["academy", "study", "devineers"] },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "OTP sent",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    sent: { type: "boolean" },
                    delivery: { type: "string", enum: ["email", "console"] },
                    expiresIn: { type: "integer", example: 300 },
                  },
                },
              },
            },
          },
          "400": errorResponse("Invalid email or section"),
          "401": errorResponse("No admin found for this email/section"),
          "429": errorResponse("Rate limited"),
          "503": errorResponse("SMTP not configured in production"),
        },
      },
    },
    "/api/admin/verify-otp": {
      post: {
        tags: ["Admin Auth"],
        summary: "Verify OTP and start admin session",
        description:
          "Sets the `HttpOnly` session cookie and returns the `csrf` token required in the `x-csrf-token` header for state-changing admin endpoints.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "section", "code"],
                properties: {
                  email: { type: "string", format: "email" },
                  section: { type: "string", enum: ["academy", "study", "devineers"] },
                  code: { type: "string", pattern: "^\\d{6}$", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Signed in",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    email: { type: "string" },
                    section: { type: "string", enum: ["academy", "study", "devineers"] },
                    csrf: { type: "string" },
                    authenticated: { type: "boolean", example: true },
                  },
                },
              },
            },
          },
          "400": errorResponse("Invalid input"),
          "401": errorResponse("Invalid or expired code"),
        },
      },
    },
    "/api/admin/logout": {
      post: {
        tags: ["Admin Auth"],
        summary: "Sign out current admin session",
        security: ADMIN_WRITE_SECURITY,
        responses: {
          "200": {
            description: "Signed out",
            content: {
              "application/json": {
                schema: { type: "object", properties: { success: { type: "boolean", example: true } } },
              },
            },
          },
        },
      },
    },

    // ----- Media & Cloudinary -----
    "/api/admin/media": {
      post: {
        tags: ["Media & Cloudinary"],
        summary: "Upload a single raw file to Cloudinary",
        description:
          `Uploads a raw image or PDF binary body (max ${maxMb} MB, validated by magic bytes) to Cloudinary under the signed-in admin's section folder (\`Pocomat Computer Academy\`, \`Pocomat Web Devineers\`, or \`Pocomat Abroad Study\`). PDFs are stored as \`raw\` resources; images as \`image\` resources. Falls back to local \`data/uploads\` only in development when Cloudinary env vars are unset.`,
        security: ADMIN_WRITE_SECURITY,
        parameters: [
          {
            name: "x-file-name",
            in: "header",
            required: false,
            schema: { type: "string" },
            description: "URI-encoded original filename (e.g. `logo%20final.png`).",
          },
        ],
        requestBody: {
          required: true,
          content: Object.fromEntries(
            MEDIA_TYPES.map((mime) => [mime, { schema: { type: "string", format: "binary" } }]),
          ),
        },
        responses: {
          "201": {
            description: "File uploaded",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: { type: "string" },
                    name: { type: "string" },
                    url: { type: "string", format: "uri" },
                    type: { type: "string", enum: [...MEDIA_TYPES] },
                    bytes: { type: "integer" },
                  },
                },
              },
            },
          },
          "400": errorResponse("Invalid or unsupported file"),
          "401": errorResponse("Not signed in"),
          "403": errorResponse("Invalid CSRF token"),
          "502": errorResponse("Cloudinary upload failed"),
          "503": errorResponse("Cloudinary not configured in production"),
        },
      },
    },
    "/api/upload": {
      post: {
        tags: ["Media & Cloudinary"],
        summary: "Upload a single file (multipart/form-data) to Cloudinary",
        description:
          `Admin-only multipart upload endpoint (form field \`file\`, max ${maxMb} MB, JPG/PNG/WebP/PDF). Uploads to Cloudinary in the signed-in admin's section folder.`,
        security: ADMIN_WRITE_SECURITY,
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["file"],
                properties: {
                  file: { type: "string", format: "binary" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "File uploaded",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UploadResult" },
              },
            },
          },
          "400": errorResponse("No file uploaded, invalid file type, or file too large"),
          "401": errorResponse("Not signed in"),
          "403": errorResponse("Invalid CSRF token"),
          "502": errorResponse("Cloudinary upload failed"),
          "503": errorResponse("Cloudinary not configured in production"),
        },
      },
    },
    "/api/upload/multiple": {
      post: {
        tags: ["Media & Cloudinary"],
        summary: "Upload multiple files (multipart/form-data) to Cloudinary",
        description:
          `Admin-only multipart upload endpoint (form field \`files\`, up to 10 files, max ${maxMb} MB each, JPG/PNG/WebP/PDF). Uploads to Cloudinary in the signed-in admin's section folder.`,
        security: ADMIN_WRITE_SECURITY,
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["files"],
                properties: {
                  files: {
                    type: "array",
                    maxItems: 10,
                    items: { type: "string", format: "binary" },
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Files uploaded",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/UploadResult" },
                },
              },
            },
          },
          "400": errorResponse("No files uploaded, invalid file type, or file too large"),
          "401": errorResponse("Not signed in"),
          "403": errorResponse("Invalid CSRF token"),
          "502": errorResponse("Cloudinary upload failed"),
          "503": errorResponse("Cloudinary not configured in production"),
        },
      },
    },

    // ----- Admin CMS & Dashboard -----
    "/api/admin/state": {
      get: {
        tags: ["Admin CMS & Dashboard"],
        summary: "Get admin dashboard state",
        description:
          "Returns CMS revision, editable page overrides, media library (Cloudinary/local URLs), audit log, section inbox requests, and published content count.",
        security: ADMIN_READ_SECURITY,
        responses: {
          "200": {
            description: "Dashboard state for the signed-in admin's section",
            content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
          },
          "401": errorResponse("Not signed in"),
        },
      },
    },
    "/api/admin/catalogue": {
      get: {
        tags: ["Admin CMS & Dashboard"],
        summary: "Get editable page catalogue",
        security: ADMIN_READ_SECURITY,
        responses: {
          "200": {
            description: "Catalogue of editable pages for the admin's section",
            content: {
              "application/json": {
                schema: { type: "array", items: { type: "object", additionalProperties: true } },
              },
            },
          },
        },
      },
    },
    "/api/admin/page": {
      put: {
        tags: ["Admin CMS & Dashboard"],
        summary: "Save CMS page overrides",
        security: ADMIN_WRITE_SECURITY,
        parameters: [
          {
            name: "if-match",
            in: "header",
            required: true,
            schema: { type: "string" },
            description: "Current CMS revision number from `/api/admin/state`.",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["path", "fields"],
                additionalProperties: false,
                properties: {
                  path: { type: "string", minLength: 1, maxLength: 500 },
                  title: { type: "string", maxLength: 200 },
                  fields: { type: "object", additionalProperties: { type: "string", maxLength: 10000 } },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Saved",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" } } } } },
          },
          "400": errorResponse("Invalid page content or unsafe URL"),
          "404": errorResponse("Page not found for section"),
          "409": errorResponse("Stale revision (If-Match mismatch)"),
        },
      },
      delete: {
        tags: ["Admin CMS & Dashboard"],
        summary: "Restore CMS page to original content",
        security: ADMIN_WRITE_SECURITY,
        parameters: [
          {
            name: "if-match",
            in: "header",
            required: true,
            schema: { type: "string" },
            description: "Current CMS revision number from `/api/admin/state`.",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["path"],
                properties: { path: { type: "string" } },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Restored",
            content: { "application/json": { schema: { type: "object", properties: { success: { type: "boolean" } } } } },
          },
          "404": errorResponse("Page not found"),
          "409": errorResponse("Stale revision"),
        },
      },
    },
    "/api/admin/backup": {
      get: {
        tags: ["Admin CMS & Dashboard"],
        summary: "Download section JSON backup",
        security: ADMIN_READ_SECURITY,
        responses: {
          "200": {
            description: "JSON backup attachment for the admin's section",
            content: { "application/json": { schema: { type: "object", additionalProperties: true } } },
          },
        },
      },
    },

    // ----- Admin Accounts (Super Admin) -----
    "/api/admin/admins": {
      get: {
        tags: ["Admin Accounts"],
        summary: "List all admin accounts (super-admin only)",
        security: ADMIN_READ_SECURITY,
        responses: {
          "200": {
            description: "Admin accounts",
            content: {
              "application/json": {
                schema: { type: "array", items: { $ref: "#/components/schemas/AdminAccountView" } },
              },
            },
          },
          "403": errorResponse("Super admin required"),
        },
      },
      post: {
        tags: ["Admin Accounts"],
        summary: "Create an admin account (super-admin only)",
        security: ADMIN_WRITE_SECURITY,
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: toOpenApiSchema(adminAccount),
            },
          },
        },
        responses: {
          "201": {
            description: "Admin created",
            content: { "application/json": { schema: { $ref: "#/components/schemas/AdminAccountView" } } },
          },
          "400": errorResponse("Validation failed"),
          "403": errorResponse("Super admin required"),
          "409": errorResponse("Email already exists"),
        },
      },
    },
    "/api/admin/admins/{id}": {
      put: {
        tags: ["Admin Accounts"],
        summary: "Update an admin account (super-admin only)",
        security: ADMIN_WRITE_SECURITY,
        parameters: [idParam],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: toOpenApiSchema(adminAccount.omit({ email: true })),
            },
          },
        },
        responses: {
          "200": {
            description: "Admin updated",
            content: { "application/json": { schema: { $ref: "#/components/schemas/AdminAccountView" } } },
          },
          "400": errorResponse("Validation failed"),
          "403": errorResponse("Super admin required"),
          "404": errorResponse("Admin not found"),
        },
      },
      delete: {
        tags: ["Admin Accounts"],
        summary: "Remove an admin account (super-admin only)",
        security: ADMIN_WRITE_SECURITY,
        parameters: [idParam],
        responses: {
          "200": {
            description: "Admin removed",
            content: { "application/json": { schema: { type: "object", properties: { message: { type: "string" } } } } },
          },
          "403": errorResponse("Super admin required or cannot remove super admin"),
          "404": errorResponse("Admin not found"),
        },
      },
    },
  };

  for (const def of resources) addResourcePaths(paths, def);

  return {
    openapi: "3.0.3",
    info: {
      title: "Pocomat API",
      version: "2.0.0",
      description:
        "Unified backend API for Pocomat Computer Academy, Pocomat Abroad Study, and Pocomat Web Devineers.\n\n" +
        "**Authentication:** Admin endpoints use an `HttpOnly` session cookie (`pocomat_admin`) set by `POST /api/admin/login`. " +
        "State-changing admin requests (`POST`, `PUT`, `PATCH`, `DELETE`) also require the `x-csrf-token` header returned from `POST /api/admin/login` or `GET /api/admin/session`.",
    },
    servers: [{ url: "/", description: "Current server" }],
    tags: [
      { name: "System", description: "Health check, CMS content, and visitor form status lookup" },
      { name: "Admin Auth", description: "Email + password sign-in, session check, and logout" },
      { name: "Media & Cloudinary", description: "Image and PDF uploads stored in Cloudinary (or local dev folder)" },
      { name: "Admin CMS & Dashboard", description: "Dashboard state, page editor, and section backups" },
      { name: "Admin Accounts", description: "Super-admin account management" },
      { name: "Computer Academy", description: "Computer Academy courses, news, enrollments, students, and certificates" },
      { name: "Abroad Study", description: "Abroad Study news, testimonials, downloads, applications, and seat bookings" },
      { name: "Web Devineers", description: "Web Devineers courses, services, portfolio, team, quotes, and enrollments" },
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "pocomat_admin",
          description: "HttpOnly session cookie set by POST /api/admin/login",
        },
        csrfToken: {
          type: "apiKey",
          in: "header",
          name: "x-csrf-token",
          description: "CSRF token returned by POST /api/admin/login or GET /api/admin/session",
        },
      },
      schemas: {
        ErrorResponse: {
          type: "object",
          properties: {
            message: { type: "string" },
            errors: { type: "object", additionalProperties: { type: "string" } },
          },
          required: ["message"],
        },
        UploadResult: {
          type: "object",
          properties: {
            url: { type: "string", format: "uri" },
            publicId: { type: "string" },
            originalName: { type: "string" },
          },
          required: ["url", "publicId", "originalName"],
        },
        AdminAccountView: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            email: { type: "string", format: "email" },
            role: { type: "string", enum: ["admin", "super-admin"] },
            sections: { type: "array", items: { type: "string", enum: ["ca", "abroad", "wd"] } },
          },
        },
      },
    },
    paths,
  };
}
