import resolve from "@rollup/plugin-node-resolve";
import { terser } from "rollup-plugin-terser";
import css from "rollup-plugin-css-only";
import path from "path";
import fs from "fs";

const production = !process.env.ROLLUP_WATCH;

export default fs
  .readdirSync(path.join(__dirname, "webviews", "components", "css"))
  .map((input) => {
    const name = input.split(".")[0];
    return {
      input: "webviews/components/css/" + input,
      output: {
        sourcemap: true,
        // format: "iife",
        format: "esm",
        name: "app",
        file: "out/css/" + name + ".css",
      },
      plugins: [
        // svelte({
        //   // enable run-time checks when not in production
        //   dev: !production,
        //   // we'll extract any component CSS out into
        //   // a separate file - better for performance
        //   css: (css) => {
        //     css.write(name + ".css");
        //   },
        //   preprocess: sveltePreprocess(),
        // }),

        css({
          output: name + ".css",
        }),

        resolve({
          browser: true,
          // dedupe: [""],
        }),

        // In dev mode, call `npm run start` once
        // the bundle has been generated
        // !production && serve(),

        // Watch the `public` directory and refresh the
        // browser on changes when not in production
        // !production && livereload("public"),

        // If we're building for production (npm run build
        // instead of npm run dev), minify
        production && terser(),
      ],
      watch: {
        clearScreen: false,
      },
    };
  });
