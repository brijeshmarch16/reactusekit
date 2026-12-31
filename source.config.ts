import { defineConfig } from "fumadocs-mdx/config"

export default defineConfig({
  mdxOptions: {
    remarkCodeTabOptions: {
      parseMdx: true,
    },
    remarkNpmOptions: {
      packageManagers: [
        {
          name: "pnpm",
          command: (command) => {
            if (command.startsWith("npx")) {
              return command.replace(/^npx /, "pnpm dlx ")
            }
            if (command.startsWith("npm")) {
              return command.replace(/^npm install /, "pnpm add ")
            }
            return command
          },
        },
        {
          name: "npm",
          command: (command) => {
            if (command.startsWith("npx")) {
              return command
            }
            if (command.startsWith("npm")) {
              return command
            }
            return command
          },
        },
        {
          name: "yarn",
          command: (command) => {
            if (command.startsWith("npx")) {
              return command.replace(/^npx /, "yarn ")
            }
            if (command.startsWith("npm")) {
              return command.replace(/^npm install /, "yarn add ")
            }
            return command
          },
        },
        {
          name: "bun",
          command: (command) => {
            if (command.startsWith("npx")) {
              return command.replace(/^npx /, "bunx --bun ")
            }
            if (command.startsWith("npm")) {
              return command.replace(/^npm install /, "bun add ")
            }
            return command
          },
        },
      ],
      persist: {
        id: "package-manager",
      },
    },
  },
})
