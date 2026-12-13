import { CodeBlockCaption, CodeBlockFrame } from "@/components/mdx-code-block"

import { FONT } from "../data"

const prompt = `Add ${FONT.name} to this project as a self-hosted webfont, loaded the same way the project already loads fonts (\`next/font/local\`, \`@font-face\`, Tailwind theme, etc.).

1. Download ${FONT.downloadUrl}. From the \`DaiViet/\` folder in the zip, copy \`DaiViet-Regular.woff2\` and \`OFL.txt\` into a \`dai-viet/\` subfolder next to the project's other fonts. Skip the \`.otf\`. \`OFL.txt\` must stay with the font. Don't leave the zip or extracted files in the project.

2. Register "${FONT.name}" at weight 400, normal style, \`font-display: swap\`. Don't preload it, since it isn't used anywhere yet. If the loader generates its own family name (e.g. \`next/font\`), that's fine; expose it through a CSS variable.

3. Expose it as \`font-handwritten\` (a utility or class, matching the project's conventions) with a \`cursive\` fallback. Don't apply it anywhere; existing typography stays unchanged.

4. Quickly check that "The five boxing wizards jump quickly" renders in ${FONT.name}, not the fallback. Remove any test markup afterwards.

5. Tell me how to use it. If you couldn't download the zip or check the result, say which step I need to do by hand.`

export function WebfontPrompt() {
  return (
    <div className="border-t border-line p-4">
      <p className="mb-4 text-pretty">
        Using it on a website? Paste this prompt into your coding agent.
      </p>

      <figure data-rehype-pretty-code-figure="" className="my-0">
        <CodeBlockCaption data-rehype-pretty-code-title="" data-language="md">
          Prompt
        </CodeBlockCaption>

        <CodeBlockFrame code={prompt} hasTitle copyEvent="copy_install_prompt">
          <pre className="px-4 leading-5 wrap-break-word whitespace-pre-wrap">
            <code>{prompt}</code>
          </pre>
        </CodeBlockFrame>
      </figure>
    </div>
  )
}
