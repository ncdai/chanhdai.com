import { TextScroll } from "@/registry/components/text-scroll"

export default function TextScrollDemo() {
  return (
    <div className="mx-auto w-full max-w-xl min-w-0 px-2 py-4 sm:px-4">
      <div className="border">
        <table
          aria-label="Commits on the canary branch of vercel/next.js"
          className="w-full table-fixed text-left text-sm"
        >
          <thead className="border-b text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">
                Commit message
              </th>
              <th scope="col" className="w-20 pr-4 text-right font-medium">
                SHA
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {commits.map(({ sha, message }) => (
              <tr key={sha} className="hover:bg-muted/40">
                <td className="px-4 py-1">
                  <a
                    href={`https://github.com/vercel/next.js/commit/${sha}`}
                    className="block"
                  >
                    <TextScroll className="py-2">{message}</TextScroll>
                  </a>
                </td>
                <td className="pr-4 text-right font-mono text-xs text-muted-foreground">
                  {sha.slice(0, 7)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const commits = [
  {
    sha: "bb76135c102b581f3ca4aa07cef0047b71cf727e",
    message:
      "turbo-persistence: fix misaligned thread-local LZ4 table on macOS (#104039)",
  },
  {
    sha: "63358c8c38c4593efb5c4f3bae92b0550f611c24",
    message: "v16.6.0-canary.41",
  },
  {
    sha: "7c7c649f8da6040a8a1585560837f6a7449c6e95",
    message:
      "Turbopack: don't block the module graph on Google font file downloads (#104029)",
  },
  {
    sha: "0197fe2c843eaedd7e39cfef8f8fb9e86351842c",
    message: "test: temporarily skip e2e tests to unblock CI (#104018)",
  },
  {
    sha: "53b4cd6a4ce543b80d35d87bad1b5edb826ed390",
    message:
      "Run TypeScript 7's native compiler without its Node.js wrapper (#103975)",
  },
  {
    sha: "485c87c240dfce96f3b509bd509039aeb9d80308",
    message: "test: fix remaining PR CI flaky tests (#103897)",
  },
]
