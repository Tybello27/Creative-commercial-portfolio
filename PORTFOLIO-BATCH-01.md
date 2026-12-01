# ENI VISUALS — Batch 01 asset register

The website now has independent **Product & Campaign Images**, **Commercial Films**, and **Visual Explorations** (infinite horizontal image marquee) sections. Its existing purple / electric-lime brand styling, hero, services and about sections are retained.

This batch was selected in the conversation on 2026-12-01. All campaigns are independent speculative creative work, not commissioned client projects. No real-world campaign results are claimed.

## Upload images to `assets/portfolio/`

| File | Brand | Type |
|---|---|---|
| `meltea-chocolate.webp` | MELTÉA | Conceptual product image |
| `velora-lipstick.webp` | VELORA | Luxury lipstick still |
| `aurence-barrier-repair.webp` | AURENCE | Skincare hero |
| `blaze-brand-campaign.webp` | BLAZE | Nine-panel brand campaign |
| `lumera-radiance-serum.webp` | LUMÉRA | Serum visual |
| `glaciq-citrus.webp` | GLACIQ | Citrus drink concept |
| `brewelle-choose-your-brew.webp` | Brewelle | Overhead cold-coffee menu |
| `brewelle-cold-coffee.webp` | Brewelle | Cold-coffee flavors advertising poster |
| `crunova-chips.webp` | CRUNOVA | Potato chip cityscape |

## Upload the video to `videos/`

- `velora-beauty.mp4` — 20-second luxury lipstick commercial (vertical 9:16)

The new portfolio JavaScript is preconfigured to use precisely these paths. It hides unavailable media rather than showing unrelated substitutes or broken-image boxes. Once media is committed, reload the deployed site.

The corresponding media were provided in ChatGPT; the GitHub connector available here cannot ingest those chat-uploaded binary files. A ZIP export of the originals was created in the conversation for upload.

## Future batches

Extend `batch01Images` and `batch01Videos` in `portfolio-batch01.js`, preserving each batch's source filename and visual identity.
