<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Frontend Styling Rules

- Use Tailwind CSS as the default styling method for components.
- If a style cannot be implemented cleanly with Tailwind CSS, use CSS Modules as the fallback.
- Avoid inline `style` props unless the value is truly dynamic at runtime and cannot be expressed cleanly with Tailwind CSS.
- Avoid adding component-specific styles to global CSS unless there is a strong reason.
- When applying fonts to components, prefer Tailwind CSS classes or Tailwind-based font utilities over inline styles.
