# Anton Morsing

A website design for Danish racing driver Anton Morsing, in near-black with one bright green.

![Home page: Anton Morsing's name in white and green over a darkened photo of his single-seater](docs/readme/home.webp)

It has six pages: home, about, racing, sponsors, media and contact. The racing profile is the one to look at first. It puts a driver card beside career highlights and the season schedule.

![Racing Profile page: a photo and facts about Anton next to a numbered list of career highlights](docs/readme/racing-profile.webp)

## Status

This is the code of our version, kept as an example of the work. The site now at antonmorsing.com is a different one. Some content here was never final: the partner logos in `src/constants.ts` are placeholders, and the contact form shows a thank-you message without sending anything.

## Run it

```bash
git clone https://github.com/tsvtnv/AntonMorsing.git
cd AntonMorsing
npm install
npm run dev
```

Open http://localhost:3000. You don't need an `.env` file.

## Files

- `src/pages/`: one file per page
- `src/components/`: the parts of the home page, such as the hero, stats and latest results
- `src/images.ts`: every photo address in one place
- `src/constants.ts`: menu, figures and partners

React, TypeScript, Vite, Tailwind CSS and Framer Motion.

Licence: MIT. Built by [Octelis](https://octelis.com) (formerly TsvWeb).
