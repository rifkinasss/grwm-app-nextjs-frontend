export type PlaybookGuide = {
  id: string;
  category: string;
  title: string;
  steps: string[];
  media?: { kind: "image" | "video"; url: string };
};

export const playbookPath = "/sales/playbook";
export const nonSalesPlaybookPath = "/sales/non-sales-playbook";
export const playbookPageSize = 8;

export function paginateGuides(guides: PlaybookGuide[], category: string, query: string, requestedPage: string) {
  const needle = query.trim().toLocaleLowerCase("id-ID");
  const matched = guides.filter((guide) =>
    (!category || guide.category === category) &&
    (!needle || [guide.title, ...guide.steps].some((text) => text.toLocaleLowerCase("id-ID").includes(needle))),
  );
  const pageCount = Math.max(1, Math.ceil(matched.length / playbookPageSize));
  const requested = /^\d+$/.test(requestedPage) ? Number(requestedPage) : 1;
  const page = Math.min(pageCount, Math.max(1, requested));
  return { count: matched.length, page, pageCount, guides: matched.slice((page - 1) * playbookPageSize, page * playbookPageSize) };
}
