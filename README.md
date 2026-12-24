# Music App UI

The front end of a music school website. This is a design project, so there are no accounts, payments or real lessons.

## Pages

- **Home:** featured courses, webinars, instructors and reviews
- **Courses:** search and filter six sample courses from `src/data/music_courses.json`
- **Course page:** level, length, teacher and a plan for each week
- **Contact:** a sample form that checks what you type, but does not send it

The school, people, reviews and prices are made up. Photos are from Unsplash.

## Built with

Next.js 14, React, TypeScript, Tailwind CSS and Framer Motion. The animated cards, beams and wavy background in `src/components/ui` are adapted from [Aceternity UI](https://ui.aceternity.com).

## Run it

You need Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Run `npm test` for the tests and `npm run lint` for the code check.

To add a course, add it to `src/data/music_courses.json`. Its page, the menu, the footer and the search pick it up by themselves.
