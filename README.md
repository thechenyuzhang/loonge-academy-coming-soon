# Loong.Academy · Which cards can I open?

A single-page directory for students exploring course planning and academic support. It separates one destination a visitor can open from two ideas still marked **Coming Soon**.

| Card | What a visitor can do |
| --- | --- |
| PlanMyCourses | Open [planmycourses.com](https://planmycourses.com) in a separate tab. |
| Networking Assistant | Read a short proposal for follow-up recommendations. |
| AI Learning Assistant | Read the concept for personalized tutoring. |

The linked site operates separately. This repository contains the directory UI, with no student records, recommendation service or registration flow.

## A navigation test with no mouse

Start above the three cards and press Tab. Exactly one course destination should be reachable within the group. A keyboard user should never have to open a placeholder to learn it is unavailable. On a narrow phone, check that the status stays with its title after the cards stack.

The design tradeoff is how to convey future plans without making them look like links. Here, the two previews remain ordinary content until there is a destination to open.

<details>
<summary>Run the page and make a preview available</summary>

## Preview the page

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). At a narrow viewport, check that the title fits and the cards stack. Press Tab to find the course-planning link. The preview cards should not behave like buttons.

## Editing the directory

[The page](app/page.tsx) contains the card copy and link. [The layout](app/layout.tsx) sets the page title, description and Inter font. The font is loaded through Next.js from Google, so a fresh build may need network access. The [logo](public/logo.png) ships with the page.

If a preview becomes available, replace its static container with a descriptive link and verify both keyboard focus and the destination. `npm run lint` and `npm run build` are defined in [package.json](package.json).

</details>
