import { collection, config, fields } from "@keystatic/core";

// Картинки кейсів. Keystatic сам додає теку з slug кейсу: public/images/work/<slug>/…
const images = { directory: "public/images/work", publicPath: "/images/work/" };

// На зібраному сайті кейси зберігаються через GitHub. Локально за замовчуванням файли пишуться прямо в проєкт;
// GitHub-режим у dev вмикає окремий запуск: NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev
const useGitHub = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  // Гілку адмінка бере за замовчуванням із репозиторію (main), тож збереження йдуть одразу в неї.
  storage: useGitHub ? { kind: "github", repo: "olhamelnyk-sketch/portfolio-system" } : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*",
      slugField: "slug",
      // Текст кейсу — по центру, решта полів — збоку.
      entryLayout: "content",
      format: { contentField: "body" },
      columns: ["title", "group", "order", "draft"],
      schema: {
        title: fields.text({
          label: "Project title",
          description: "Shown on the project card and at the top of the case study.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Slug (page address)",
          description:
            "The end of the page address, for example: wellmedic. Use only small English letters, numbers and hyphens (-). No spaces.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small English letters, numbers and hyphens (-). No spaces.",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick this while the project is not ready to be shown on the site.",
          defaultValue: false,
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the list of projects. A smaller number comes first: 1, 2, 3…",
          validation: { isRequired: true },
        }),
        group: fields.select({
          label: "Group on the Work page",
          description:
            "Where the project appears on the Work page. Selected work is the main level, then redesigns.",
          options: [
            { label: "Selected work", value: "selected" },
            { label: "Redesigns", value: "concept" },
          ],
          defaultValue: "selected",
        }),
        featured: fields.checkbox({
          label: "Show on the home page",
          description: "Tick to include this project in “Selected Work” on the home page.",
          defaultValue: false,
        }),
        shortDescription: fields.text({
          label: "Short description",
          description: "One or two sentences for the project card.",
          multiline: true,
          validation: { isRequired: true },
        }),
        cardLabel: fields.text({
          label: "Card label",
          description:
            "Optional. Short line under the cover, for example: Mobile school app. If empty, the category is shown.",
        }),
        teamLabel: fields.text({
          label: "Card team note",
          description: "Optional. Right side of the same line, for example: Team of 2. If empty, the project type is shown.",
        }),
        projectNote: fields.text({
          label: "Project note",
          description: "Optional. Shown next to the project type on the case page. If empty, study projects show: Study project.",
        }),
        category: fields.select({
          label: "Category",
          description: "What kind of project this is.",
          options: [
            { label: "Healthcare", value: "healthcare" },
            { label: "Education", value: "education" },
            { label: "Landing Page", value: "landing-page" },
            { label: "Web Design", value: "web-design" },
          ],
          defaultValue: "healthcare",
        }),
        projectType: fields.select({
          label: "Project type",
          description: "Who the work was done for. Please mark study and personal work honestly.",
          options: [
            { label: "Study", value: "study" },
            { label: "Personal", value: "personal" },
            { label: "Client", value: "client" },
            { label: "Team", value: "team" },
          ],
          defaultValue: "study",
        }),
        role: fields.text({
          label: "Your role",
          description: "Your role and what you were responsible for, for example: UX/UI Designer.",
          validation: { isRequired: true },
        }),
        tools: fields.multiselect({
          label: "Tools",
          description: "Programs you used for this project. Optional.",
          options: [
            { label: "Figma", value: "figma" },
            { label: "Photoshop", value: "photoshop" },
            { label: "Claude Code", value: "claude-code" },
          ],
        }),
        team: fields.text({
          label: "Team",
          description: "Optional. Shown on the case page next to role and tools, for example: Team of 3. Leave empty for solo projects.",
        }),
        year: fields.integer({
          label: "Year",
          description: "Optional. The year the project was made or finished, for example: 2026. Not shown on the case page.",
        }),
        coverImage: fields.image({
          label: "Cover image",
          description: "The main picture for the project card and the top of the case study.",
          ...images,
          validation: { isRequired: true },
        }),
        thumbnailImage: fields.image({
          label: "Small card image",
          description: "Optional. Add only if the small card needs a different picture from the cover.",
          ...images,
        }),
        behanceUrl: fields.url({
          label: "Behance link",
          description: "Optional. Full address of the project on Behance, starting with https://",
        }),
        figmaUrl: fields.url({
          label: "Figma link",
          description: "Optional. Figma prototype or file that visitors are allowed to see.",
        }),
        seoTitle: fields.text({
          label: "Search engine title",
          description: "Title shown in Google results and on the browser tab. Make it different for every project.",
          validation: { isRequired: true },
        }),
        seoDescription: fields.text({
          label: "Search engine description",
          description: "One or two sentences shown under the title in Google results.",
          multiline: true,
          validation: { isRequired: true },
        }),
        ogImage: fields.image({
          label: "Sharing image",
          description: "Optional. Picture shown when someone shares a link to this project.",
          ...images,
        }),
        body: fields.markdoc({
          label: "Case study text",
          description: "The story of the project. You can add headings, lists, links and pictures between paragraphs.",
          options: { image: images },
        }),
      },
    }),
  },
});
