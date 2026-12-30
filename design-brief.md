# Iraq Talent — design brief

## Design read
For owners and managers of Iraqi companies, and for ambitious graduates entering the workforce. The register is confident, plain-spoken and grown up: a serious practice that diagnoses before it advises, not a consultancy that sells slides.

## Concept spine
**The clinic.** The site behaves like a well-run practice: it opens with a wall of people at work, then takes a history (who we are, what we diagnose), shows the treatment files (client outcomes), explains the two doors (consulting, development), and ends at reception. Generous white space, one warm accent, photography treated in deep navy, type that speaks in short sentences.

## Delivery tier
`editorial` — the reference is an editorial agency site: huge display type, rounded media cards, dark and light banding, reveals and hover states only. Chosen because the visitor picked Non-animated at intake and the reference's own motion vocabulary is reveals, sticky cards and marquees, not a camera journey.

## Animation mode
non-animated — user picked Non-animated at intake

## Locked palette
- Brand navy `#1E3057` (from the logo) as the dark ground and primary type colour; deeper ink `#131F38` for the darkest band.
- Brand orange `#EF8121` (from the logo) as the single saturated accent: primary action fill, accent words, index numerals.
- Paper `#F4F5F7` for light sections, pure white `#FFFFFF` for the manifesto and cards.
- Muted text `#5B6678` on light, `#A9B3C6` on navy.
Defence: both hexes come straight from the supplied logo, so the site cannot drift off-brand. Orange is the only saturation on the page, which is why it can carry buttons without shouting. (This overrides the banned near-black + orange family because the accent is the user's own mark, paired with navy, not graphite.)

## Locked type
Display and body: **Outfit** (geometric grotesque, tight tracking at display sizes, the closest free match to the reference's rounded geometric sans). Micro-labels: Outfit uppercase at 11px with 0.18em tracking. No serif anywhere; the reference carries no serif and this is a practice, not a heritage house.

## Section plan (home)
1. Hero — full-bleed rounded photo wall under a centred two-line display, dark navy veil (family A).
2. Manifesto — centred narrow stack, avatar cluster plus one pill (family B).
3. Client outcomes — three stacked sticky cards, full-bleed media, glass metric plates (family C).
4. Where we work — 50/50: orbit diagram with city tags left, copy right (family D).
5. Business consulting — image collage left, heading right, then a numbered horizontal rail of the seven practices (family E).
6. Talent development — three tall stacked rows, oversized numerals, level status tags (family F).
7. Founder note — dark offset single column at 55% width (family G).
8. Evidence band — three figures on hairlines, no cards (family H).
9. Close — pastel navy/orange gradient plate with two actions (family I).
10. Footer — dark, three columns, heavy links.
Eyebrow budget: ceil(10/3) = 4. Used: 4 (manifesto, where we work, consulting, founder note).

## Asset plan
Image generation is blocked by the account's daily image limit, so photography is placeholder material taken from the reference site as the client authorised, re-graded into one cool navy set (gradient map, highlights compressed, 22% of original colour kept) so the borrowed frames read as a deliberate editorial edit.

Set: 8 hero reel frames (crossfading Ken Burns reel, since the reference exposes no video file), 7 service card crops, 3 level crops, plus the supplied logo and a 1200x630 cover. Every image is referenced by a route. The hero component carries a `HERO_VIDEO` constant so a real filmed hero swaps the reel for a video with one line.

## CTA inventory
- `Book a consultation` (nav, navy pill, arrow travels on hover; the close plate reuses it as a filled block that lifts).
- `Explore programs` (nav, orange pill, label splits to reveal an arrow; close plate reuses it).
- `Client stories` (manifesto, orange hairline pill that floods on hover).
- Client card arrow (circular button that rotates its arrow on hover).
- `Plan a conversation` (where we work, text link whose underline draws like a route line).
- Practice rows (whole row is the hit area, numeral slides, row shears a shade lighter).
- `Apply` per level (stamp that presses on click).
