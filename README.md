<p>
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/grid.svg?title=chanhdai.com&amp;subtitle=A+pixel-perfect+dev+portfolio+and+shadcn+registry.&amp;logo=data%3Aimage%2Fsvg%2Bxml%2C%3Csvg+xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27+fill%3D%27none%27+viewBox%3D%270+0+24+24%27%3E%3Cpath+fill%3D%27%2523000%27+d%3D%27M9+18H3v-3h6zm12-9h-6v6h6v3h-9V6h9zM3+15H0V9h3zm21+0h-3V9h3zM9+9H3V6h6z%27%2F%3E%3C%2Fsvg%3E&amp;size=wide&amp;mode=dark&amp;theme=zinc&amp;font=geist" /><img alt="chanhdai.com" src="https://shieldcn.dev/header/grid.svg?title=chanhdai.com&amp;subtitle=A+pixel-perfect+dev+portfolio+and+shadcn+registry.&amp;logo=data%3Aimage%2Fsvg%2Bxml%2C%3Csvg+xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27+fill%3D%27none%27+viewBox%3D%270+0+24+24%27%3E%3Cpath+fill%3D%27%2523000%27+d%3D%27M9+18H3v-3h6zm12-9h-6v6h6v3h-9V6h9zM3+15H0V9h3zm21+0h-3V9h3zM9+9H3V6h6z%27%2F%3E%3C%2Fsvg%3E&amp;size=wide&amp;mode=light&amp;theme=zinc&amp;font=geist" /></picture>
</p>

<p>
  <a href="./LICENSE"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/ncdai/chanhdai.com/license.svg?variant=outline&amp;font=geist" /><img alt="license" src="https://shieldcn.dev/github/ncdai/chanhdai.com/license.svg?variant=outline&amp;mode=light&amp;font=geist" /></picture></a>
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://www.shieldcn.dev/github/stars/ncdai/chanhdai.com.svg?variant=outline&amp;mode=dark&amp;font=geist"><img alt="GitHub Stars" src="https://www.shieldcn.dev/github/stars/ncdai/chanhdai.com.svg?variant=outline&amp;mode=light&amp;font=geist"></picture>
  <a href="https://github.com/ncdai/chanhdai.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/views/repo/ncdai/chanhdai.com.svg?base=8541&amp;variant=outline&amp;font=geist" /><img alt="repo views" src="https://shieldcn.dev/views/repo/ncdai/chanhdai.com.svg?base=43218&amp;variant=outline&amp;mode=light&amp;font=geist" /></picture></a>
</p>

I’m Chánh Đại, a design engineer. This is the source for my portfolio, blog, and the `@ncdai` shadcn registry. You can explore how I built the site or install individual components in your own project.

[Visit my portfolio](https://chanhdai.com) · [Read the blog](https://chanhdai.com/blog) · [Browse components](https://chanhdai.com/components) · [Browse blocks](https://chanhdai.com/blocks)

[![Portfolio in dark mode](https://assets.chanhdai.com/images/screenshot-desktop-dark.webp?t=1778602757#gh-dark-mode-only)](https://chanhdai.com#gh-dark-mode-only)
[![Portfolio in light mode](https://assets.chanhdai.com/images/screenshot-desktop-light.webp?t=1778602757#gh-light-mode-only)](https://chanhdai.com#gh-light-mode-only)

## Install a component

[React Wheel Picker](https://chanhdai.com/components/react-wheel-picker) lets users scroll through options on an iOS-style wheel with smooth inertia and optional infinite looping. To add it to a Next.js project with shadcn/ui configured, run

```bash
npx shadcn@latest add @ncdai/wheel-picker
```

See the [React Wheel Picker docs](https://chanhdai.com/components/react-wheel-picker) for dependencies and usage. You can also [explore the registry source](./src/registry).

## Explore the site

I built the site with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and shadcn/ui.

- **Portfolio** — [Profile, projects, and experience](./src/features/portfolio/data) live in TypeScript files. Start with [user.ts](./src/features/portfolio/data/user.ts) to update the profile.
- **Blog and component docs** — [Blog posts](./src/features/doc/content/blog) and [component docs](./src/features/doc/content/components) share an MDX pipeline. The folder determines the category.
- **Feeds and Markdown** — Subscribe to [blog posts](https://chanhdai.com/blog/rss), [components](https://chanhdai.com/components/rss), or [blocks](https://chanhdai.com/blocks/rss) via RSS. Browse the [Markdown index](https://chanhdai.com/llms.txt) for plain-text versions of the content.

## Run locally

Follow the [development guide](./DEVELOPMENT.md#setup) to install Portless and project dependencies, then configure `.env.local`. Run `pnpm dev` and open [ncdai.localhost](https://ncdai.localhost).

You’ll also need Bun for `pnpm registry:build`, which runs as part of `pnpm build`.

## License and branding

You can reuse my code and writing under the [MIT license](./LICENSE). Keep the copyright and permission notices in copies or substantial portions of the work.

If you fork this site, replace my personal details, names, logos, and portraits before publishing. The [trademark and brand policy](./TRADEMARK.md) explains when you can use my name and brand assets and when you need permission.

## Contributors

<p>
  <a href="https://github.com/ncdai/chanhdai.com/graphs/contributors"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/contributors/ncdai/chanhdai.com.svg?title=false&amp;size=48&amp;align=left&amp;mode=dark&amp;font=geist&amp;watermark=true" /><img alt="contributors" src="https://shieldcn.dev/contributors/ncdai/chanhdai.com.svg?title=false&amp;size=48&amp;align=left&amp;mode=light&amp;font=geist&amp;watermark=true" /></picture></a>
</p>

## Sponsors

Thank you to everyone who supports this project.

<table>
  <tbody>
    <tr>
      <td colspan="3"><strong>Open Source Program</strong></td>
    </tr>
    <tr>
      <td>
        <a href="https://claude.com?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/claude-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/claude.svg"
              alt="Claude"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://openai.com/codex?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/codex-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/codex.svg"
              alt="Codex"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://openpanel.dev/open-source?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/openpanel-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/openpanel.svg"
              alt="OpenPanel"
            />
          </picture>
        </a>
      </td>
    </tr>
    <tr>
      <td>
        <a href="https://posthog.com/startups?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/posthog-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/posthog.svg"
              alt="PostHog"
            />
          </picture>
        </a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td colspan="3"><strong>Platinum Sponsors</strong></td>
    </tr>
    <tr>
      <td>
        <a href="https://www.nixtla.io?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/nixtla-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/nixtla.svg"
              alt="Nixtla"
            />
          </picture>
        </a>
      </td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td colspan="3"><strong>Gold Sponsors</strong></td>
    </tr>
    <tr>
      <td>
        <a href="https://shadcnspace.com?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/shadcnspace-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/shadcnspace.svg"
              alt="Shadcn Space"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://reactbits.dev?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/reactbits-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/reactbits.svg"
              alt="React Bits"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://reui.io?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/reui-dark.svg?v=1"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/reui.svg?v=1"
              alt="ReUI"
            />
          </picture>
        </a>
      </td>
    </tr>
    <tr>
      <td colspan="3"><strong>Silver Sponsors</strong></td>
    </tr>
    <tr>
      <td>
        <a href="https://shadcnstudio.com?utm_source=chanhdai.com&utm_medium=banner&utm_campaign=github">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/shadcnstudio-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/shadcnstudio.svg"
              alt="shadcnstudio.com"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://www.shadcnblocks.com?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/shadcnblocks-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/shadcnblocks.svg"
              alt="Shadcnblocks"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://beste.dev?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/beste-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/beste.svg"
              alt="Beste"
            />
          </picture>
        </a>
      </td>
    </tr>
    <tr>
      <td colspan="3"><strong>Spark Supporters</strong></td>
    </tr>
    <tr>
      <td>
        <a href="https://uirules.com?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/uirules-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/uirules.svg"
              alt="UI Rules"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://shoogle.dev?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/shoogle-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/shoogle.svg"
              alt="Shoogle"
            />
          </picture>
        </a>
      </td>
      <td>
        <a href="https://www.fonttrio.xyz?utm_source=chanhdai.com">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcset="https://assets.chanhdai.com/images/sponsors/fonttrio-dark.svg"
            />
            <img
              src="https://assets.chanhdai.com/images/sponsors/fonttrio.svg"
              alt="Fonttrio"
            />
          </picture>
        </a>
      </td>
    </tr>
    <tr>
      <td align="center"><a href="https://github.com/AnukarOP">Anukar</a></td>
      <td align="center"><a href="https://github.com/raksalim">Raksa Lim</a></td>
      <td align="center"><a href="https://lndev.me?utm_source=chanhdai.com">Leonel Ngoya</a></td>
    </tr>
    <tr>
      <td align="center"><a href="https://github.com/fadymondy">Fady Mondy</a></td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>

> Found this project useful? [Sponsor me](https://github.com/sponsors/ncdai) to help with support and maintenance.

## Stats

![Stats](https://repobeats.axiom.co/api/embed/583bf08fbdef57c3921d3cfda902d546df3e6ed1.svg "Repobeats analytics image")
