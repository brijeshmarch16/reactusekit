import { loader } from "fumadocs-core/source"
import { defineDocs } from "fumadocs-mdx/macro"

// Read statically by the bundler: keep this a top-level const with inline,
// literal options.
const docs = defineDocs({
  dir: "content/docs",
  docs: {
    lastModified: true,
  },
})

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
})
