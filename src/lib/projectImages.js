/**
 * Collects project images at build time. Any image placed in
 *   src/assets/projects/<project id>/
 * is bundled, optimised by Vite and attached to that project — no code edits.
 * Files are sorted by name; the first one is the cover.
 *
 * Each image is returned as { src, name, alt }. The alt text comes from the
 * project's `imageAlts` (keyed by file name without extension), then its
 * `imageAlt`, then a generic fallback.
 */
const files = import.meta.glob('../assets/projects/*/*.{png,jpg,jpeg,webp,avif,gif,PNG,JPG,JPEG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const byProject = {}
Object.keys(files)
  .sort()
  .forEach((path) => {
    const [id, file] = path.split('/').slice(-2)
    ;(byProject[id] ??= []).push({ src: files[path], name: file.replace(/\.[^.]+$/, '') })
  })

/** All images for a project: files from its folder first, then any paths listed in data. */
export function imagesFor(project) {
  const listed = (project.images ?? []).map((src) => ({ src, name: '' }))
  return [...(byProject[project.id] ?? []), ...listed].map(({ src, name }, i) => ({
    src,
    name,
    alt: project.imageAlts?.[name] ?? project.imageAlt ?? `${project.title} — documentation ${i + 1}`,
  }))
}
